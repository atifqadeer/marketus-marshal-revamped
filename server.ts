import dotenv from 'dotenv';
import express, {type NextFunction, type Request, type Response} from 'express';
import fs from 'fs/promises';
import net from 'net';
import path from 'path';
import {z} from 'zod';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const BASE_DATA_DIR = path.resolve(process.cwd(), 'data');
const SUBMISSIONS_FILE = path.resolve(BASE_DATA_DIR, 'submissions.json');

// Sliding window per-IP rate limiter (in-memory)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 12;
const ipRequests = new Map<string, number[]>();

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress ?? 'unknown';
}

function checkRateLimit(req: Request, res: Response, next: NextFunction): void {
  const ip = getClientIp(req);
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    res.status(429).json({
      ok: false,
      error: 'Too many requests from this network. Please wait a few minutes and try again.',
    });
    return;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  next();
}

function isPrivateOrLocalHostname(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (lower === 'localhost' || lower.endsWith('.local') || lower === '0.0.0.0') {
    return true;
  }
  if (net.isIPv4(lower)) {
    const parts = lower.split('.').map(Number);
    if (parts[0] === 10 || parts[0] === 127 || parts[0] === 0) return true;
    if (parts[0] === 169 && parts[1] === 254) return true;
    if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
    if (parts[0] === 192 && parts[1] === 168) return true;
  }
  if (net.isIPv6(lower)) {
    if (lower === '::1' || lower.startsWith('fc') || lower.startsWith('fd') || lower.startsWith('fe80')) {
      return true;
    }
  }
  return false;
}

async function forwardWebhook(webhookUrl: string | undefined, payload: Record<string, unknown>): Promise<void> {
  if (!webhookUrl || webhookUrl.trim() === '') return;
  let parsed: URL;
  try {
    parsed = new URL(webhookUrl.trim());
  } catch {
    throw new Error('Configured webhook URL is invalid.');
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error('Configured webhook URL must use HTTP or HTTPS.');
  }
  if (isPrivateOrLocalHostname(parsed.hostname)) {
    throw new Error('Configured webhook URL points to a restricted host.');
  }
  const response = await fetch(parsed.toString(), {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) {
    throw new Error(`Upstream submission service returned status ${response.status}`);
  }
}

interface SubmissionsStore {
  consultations: Array<Record<string, unknown>>;
  newsletters: Array<Record<string, unknown>>;
  contacts: Array<Record<string, unknown>>;
}

async function appendSubmission(
  bucket: keyof SubmissionsStore,
  record: Record<string, unknown>,
): Promise<void> {
  if (!SUBMISSIONS_FILE.startsWith(BASE_DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path configuration.');
  }
  await fs.mkdir(BASE_DATA_DIR, {recursive: true});
  let store: SubmissionsStore = {consultations: [], newsletters: [], contacts: []};
  try {
    const raw = await fs.readFile(SUBMISSIONS_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<SubmissionsStore>;
    store = {
      consultations: Array.isArray(parsed.consultations) ? parsed.consultations : [],
      newsletters: Array.isArray(parsed.newsletters) ? parsed.newsletters : [],
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
    };
  } catch {
    // Initialize fresh store if not created yet
  }
  store[bucket].push(record);
  const tmpFile = `${SUBMISSIONS_FILE}.${Date.now()}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(store, null, 2), 'utf8');
  await fs.rename(tmpFile, SUBMISSIONS_FILE);
}

const consultationSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(120),
  businessName: z.string().trim().min(2, 'Please enter your business name.').max(160),
  phone: z.string().trim().min(6, 'Please enter a valid phone number.').max(40),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  availabilityDate: z.string().trim().min(1, 'Please select your preferred date.').max(40),
  availabilityTime: z.string().trim().min(1, 'Please select your preferred time.').max(40),
  details: z.string().trim().min(5, 'Please share brief details about your requirements.').max(2000),
  website_hp: z.string().max(0).optional().default(''),
});

const newsletterSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  website_hp: z.string().max(0).optional().default(''),
});

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(120),
  company: z.string().trim().max(160).optional().default(''),
  phone: z.string().trim().min(6, 'Please enter a valid phone number.').max(40),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  subject: z.string().trim().min(2, 'Please enter a subject.').max(200),
  message: z.string().trim().min(10, 'Please enter a message (at least 10 characters).').max(2500),
  website_hp: z.string().max(0).optional().default(''),
});

const SERVICE_SLUGS = [
  'strategic-marketing-planning',
  'web-solutions',
  'ppc-pay-per-click',
  'social-media-marketing',
  'digital-product-solutions',
  'content-creation',
  'voice-over',
  'snapchat-lenses-creation',
  'ai-receptionist-automation',
  'seo-sem',
];

function resolveBaseUrl(req: Request): string {
  const configured = process.env.APP_URL;
  if (configured && configured.startsWith('http') && !configured.includes('MY_APP_URL')) {
    return configured.replace(/\/+$/, '');
  }
  const proto = req.headers['x-forwarded-proto'] || req.protocol || 'https';
  const host = req.headers['x-forwarded-host'] || req.get('host') || 'marketusmarshal.com';
  return `${proto}://${host}`;
}

async function createServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({limit: '64kb'}));

  app.get('/api/health', (_req, res) => {
    res.json({status: 'ok', service: 'marketus-marshal'});
  });

  app.post('/api/consultation', checkRateLimit, async (req, res) => {
    const parsed = consultationSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: parsed.error.issues[0]?.message ?? 'Invalid consultation booking data.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }
    const {website_hp: _hp, ...cleanData} = parsed.data;
    const submission = {
      id: `cons_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      type: 'consultation',
      createdAt: new Date().toISOString(),
      ...cleanData,
    };

    try {
      await appendSubmission('consultations', submission);
      await forwardWebhook(process.env.CONSULTATION_WEBHOOK_URL, submission);
      res.status(201).json({
        ok: true,
        id: submission.id,
        message: 'Your 20-minute free consultation call request has been received. Our Doha team will confirm shortly via email.',
      });
    } catch (err) {
      console.error('Consultation submission error:', err);
      res.status(502).json({
        ok: false,
        error: 'Unable to record your booking right now. Please email connect@marketusmarshal.com directly.',
      });
    }
  });

  app.post('/api/newsletter', checkRateLimit, async (req, res) => {
    const parsed = newsletterSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: parsed.error.issues[0]?.message ?? 'Invalid newsletter subscription data.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }
    const {website_hp: _hp, ...cleanData} = parsed.data;
    const subscription = {
      id: `news_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      type: 'newsletter',
      createdAt: new Date().toISOString(),
      ...cleanData,
    };

    try {
      await appendSubmission('newsletters', subscription);
      await forwardWebhook(process.env.NEWSLETTER_WEBHOOK_URL, subscription);
      res.status(201).json({
        ok: true,
        id: subscription.id,
        message: 'You are subscribed. Welcome to Marketus Marshal tips and digital resources.',
      });
    } catch (err) {
      console.error('Newsletter submission error:', err);
      res.status(502).json({
        ok: false,
        error: 'Unable to complete your subscription right now. Please try again shortly.',
      });
    }
  });

  app.post('/api/contact', checkRateLimit, async (req, res) => {
    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: parsed.error.issues[0]?.message ?? 'Invalid contact inquiry data.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }
    const {website_hp: _hp, ...cleanData} = parsed.data;
    const inquiry = {
      id: `cont_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      type: 'contact',
      createdAt: new Date().toISOString(),
      ...cleanData,
    };

    try {
      await appendSubmission('contacts', inquiry);
      await forwardWebhook(process.env.CONSULTATION_WEBHOOK_URL, inquiry);
      res.status(201).json({
        ok: true,
        id: inquiry.id,
        message: 'Message received. A Marketus Marshal strategist will respond within one business day.',
      });
    } catch (err) {
      console.error('Contact submission error:', err);
      res.status(502).json({
        ok: false,
        error: 'Unable to send your message right now. Please email connect@marketusmarshal.com.',
      });
    }
  });

  app.get('/robots.txt', (req, res) => {
    const baseUrl = resolveBaseUrl(req);
    res.type('text/plain').send(`User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = resolveBaseUrl(req);
    const routes = [
      '/',
      '/about-us',
      '/services',
      ...SERVICE_SLUGS.map((s) => `/services/${s}`),
      '/contact-us',
      '/privacy-policy',
      '/term-of-services',
      '/cookie-policy',
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
      .map(
        (route) =>
          `  <url>\n    <loc>${baseUrl}${route}</loc>\n    <changefreq>${route === '/' ? 'weekly' : 'monthly'}</changefreq>\n    <priority>${route === '/' ? '1.0' : route.startsWith('/services') ? '0.8' : '0.7'}</priority>\n  </url>`,
      )
      .join('\n')}\n</urlset>`;
    res.type('application/xml').send(xml);
  });

  if (process.env.NODE_ENV !== 'production') {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Marketus Marshal server running at http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
