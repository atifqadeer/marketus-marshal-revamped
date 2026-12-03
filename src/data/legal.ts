export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDocument {
  title: string;
  intro: string;
  sections: LegalSection[];
}

export const PRIVACY_POLICY: LegalDocument = {
  title: 'Privacy Policy',
  intro:
    'MarketusMarshall (“Company”, “we”, “us”, “our”) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website (“Site”) and use our services.',
  sections: [
    {
      heading: 'Information We Collect',
      paragraphs: [
        'We may collect personal information that you voluntarily provide to us, such as your name, email address, phone number, and payment information. We also collect non-personal information, such as your IP address, browser type, and access times, to improve our Site and services.',
      ],
    },
    {
      heading: 'How We Collect Information',
      paragraphs: [],
      bullets: [
        'Directly from You: When you fill out forms on our Site or contact us directly.',
        'Automatically: Through cookies and other tracking technologies as you navigate our Site.',
        'From Third Parties: Such as our business partners or service providers.',
      ],
    },
    {
      heading: 'Use of Information',
      paragraphs: ['We use the information we collect to:'],
      bullets: [
        'Provide and manage our services',
        'Process transactions and send related information',
        'Communicate with you about your account or transactions',
        'Improve our Site and services',
        'Comply with legal obligations',
      ],
    },
    {
      heading: 'Sharing of Information',
      paragraphs: [
        'We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this Privacy Policy. We may share your information with trusted third parties who assist us in operating our Site and services.',
      ],
    },
    {
      heading: 'Data Security',
      paragraphs: [
        'We implement appropriate security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. However, no internet transmission is completely secure, and we cannot guarantee the absolute security of your information.',
      ],
    },
    {
      heading: 'Data Retention',
      paragraphs: [
        'We will retain your personal information for as long as necessary to fulfill the purposes for which it was collected, or as required by law.',
      ],
    },
    {
      heading: 'Your Rights',
      paragraphs: [
        'You have the right to access, correct, or delete your personal information. You may also object to the processing of your data or request the restriction of processing. To exercise these rights, please contact us at connect@marketusmarshal.com.',
      ],
    },
    {
      heading: "Children's Privacy",
      paragraphs: [
        'Our Site is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If we become aware that we have inadvertently received personal information from a child under the age of 13, we will delete such information from our records.',
      ],
    },
    {
      heading: 'Changes to This Policy',
      paragraphs: [
        'We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on our Site. Your continued use of our Site and services after any changes constitutes your acceptance of the new Privacy Policy.',
      ],
    },
  ],
};

export const TERMS_OF_SERVICE: LegalDocument = {
  title: 'Terms of Service',
  intro:
    'Welcome to MarketusMarshall! These Terms of Service (“Terms”) govern your use of the MarketusMarshall website (“Site”) and the services provided by MarketusMarshall (“Company”, “we”, “us”, “our”). By accessing or using our Site, you agree to comply with and be bound by these Terms. If you do not agree to these Terms, please do not use our Site or services.',
  sections: [
    {
      heading: '1. Acceptance of Terms',
      paragraphs: [
        'By using our Site and services, you agree to be bound by these Terms and all applicable laws and regulations. If you do not agree with any part of these Terms, you must discontinue use of our Site and services immediately.',
      ],
    },
    {
      heading: '2. Modifications to Terms',
      paragraphs: [
        'We reserve the right to modify these Terms at any time. Any changes will be effective immediately upon posting on our Site. Your continued use of our Site and services after any such changes constitutes your acceptance of the new Terms.',
      ],
    },
    {
      heading: '3. Use of Site and Services',
      paragraphs: [
        'You agree to use our Site and services only for lawful purposes and in accordance with these Terms. You agree not to:',
      ],
      bullets: [
        'Use our Site in any way that violates any applicable local, national, or international law or regulation.',
        "Engage in any conduct that restricts or inhibits anyone's use or enjoyment of our Site.",
        'Introduce any viruses, trojans, worms, logic bombs, or other material that is malicious or technologically harmful.',
      ],
    },
    {
      heading: '4. Intellectual Property',
      paragraphs: [
        'All content on our Site, including text, graphics, logos, images, and software, is the property of MarketusMarshall or its content suppliers and is protected by intellectual property laws. You may not use, reproduce, distribute, or create derivative works from our content without our express written permission.',
      ],
    },
    {
      heading: '5. Limitation of Liability',
      paragraphs: [
        'MarketusMarshall is not liable for any direct, indirect, incidental, special, or consequential damages arising from your use of our Site or services. This includes, but is not limited to, any errors or omissions in content, loss of data, or interruption of service.',
      ],
    },
    {
      heading: '6. Disclaimers',
      paragraphs: [
        'The content on our Site is provided for general information purposes only. We do not warrant the accuracy, completeness, or usefulness of this information. Any reliance you place on such information is strictly at your own risk.',
      ],
    },
    {
      heading: '7. Links to Third-Party Sites',
      paragraphs: [
        'Our Site may contain links to third-party websites. These links are provided for your convenience only. We have no control over the content of these sites and accept no responsibility for them or for any loss or damage that may arise from your use of them.',
      ],
    },
    {
      heading: '8. Governing Law',
      paragraphs: [
        'These Terms are governed by and construed in accordance with the laws of the jurisdiction in which MarketusMarshall operates, without regard to its conflict of law principles.',
      ],
    },
  ],
};

export const COOKIE_POLICY: LegalDocument = {
  title: 'Cookie Policy',
  intro:
    'MarketusMarshall (“Company”, “we”, “us”, “our”) uses cookies to improve your experience on our website (“Site”). This Cookies Policy explains what cookies are, how we use them, and how you can manage them.',
  sections: [
    {
      heading: 'What Are Cookies?',
      paragraphs: [
        'Cookies are small text files that are placed on your device when you visit a website. They help the website remember your preferences and actions, making your next visit easier and the site more useful to you.',
      ],
    },
    {
      heading: 'Types of Cookies We Use',
      paragraphs: [],
      bullets: [
        'Essential Cookies: These cookies are necessary for the operation of our Site. They enable you to navigate the Site and use its features.',
        'Performance Cookies: These cookies collect information about how you use our Site, such as which pages you visit most often. This data helps us improve the performance of our Site.',
        'Functional Cookies: These cookies remember your preferences and choices to enhance your experience on our Site.',
        'Targeting Cookies: These cookies track your browsing habits to deliver personalized advertising based on your interests.',
      ],
    },
    {
      heading: 'How We Use Cookies',
      paragraphs: ['We use cookies to:'],
      bullets: [
        'Remember your preferences and settings',
        'Improve the functionality and performance of our Site',
        'Analyze Site traffic and usage patterns',
        'Deliver personalized content and advertisements',
      ],
    },
    {
      heading: 'Managing Cookies',
      paragraphs: [
        'You can control and manage cookies in your browser settings. You can choose to block or delete cookies, but please note that this may affect your ability to use certain features of our Site.',
      ],
    },
    {
      heading: 'Third-Party Cookies',
      paragraphs: [
        "We may also use third-party cookies from service providers to assist us in analyzing our Site's performance and providing personalized content and advertisements. These third parties have their own privacy policies and are responsible for their use of cookies.",
      ],
    },
    {
      heading: 'Changes to This Policy',
      paragraphs: [
        'We may update this Cookies Policy from time to time. We will notify you of any changes by posting the new Cookies Policy on our Site. Your continued use of our Site and services after any changes constitutes your acceptance of the new Cookies Policy.',
      ],
    },
  ],
};
