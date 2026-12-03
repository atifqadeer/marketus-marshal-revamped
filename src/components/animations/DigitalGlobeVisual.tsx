import {motion} from 'motion/react';

const HUB_NODES = [
  {label: 'Doha HQ', cx: 218, cy: 175, primary: true},
  {label: 'London', cx: 142, cy: 112, primary: false},
  {label: 'New York', cx: 74, cy: 146, primary: false},
  {label: 'Singapore', cx: 298, cy: 214, primary: false},
  {label: 'Riyadh', cx: 194, cy: 194, primary: false},
  {label: 'Toronto', cx: 92, cy: 122, primary: false},
];

export function DigitalGlobeVisual() {
  return (
    <div className="relative flex items-center justify-center">
      <svg
        viewBox="0 0 380 380"
        className="h-full w-full max-w-[340px] select-none"
        role="img"
        aria-label="Global digital network connecting Doha, Qatar to worldwide markets"
      >
        <defs>
          <radialGradient id="mm-globe-glow" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#046BD2" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#6D2C91" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#080B1C" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="mm-arc-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="50%" stopColor="#046BD2" />
            <stop offset="100%" stopColor="#60A5FA" />
          </linearGradient>
        </defs>

        <circle cx="190" cy="190" r="168" fill="url(#mm-globe-glow)" />

        {/* Outer orbital ring */}
        <motion.circle
          cx="190"
          cy="190"
          r="152"
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
          strokeDasharray="4 8"
          animate={{rotate: 360}}
          transition={{duration: 60, repeat: Infinity, ease: 'linear'}}
          style={{transformOrigin: '190px 190px'}}
        />

        {/* Core globe sphere wireframe */}
        <circle cx="190" cy="190" r="118" fill="rgba(16, 21, 49, 0.72)" stroke="rgba(255,255,255,0.18)" strokeWidth="1.2" />
        <ellipse cx="190" cy="190" rx="118" ry="42" fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
        <ellipse cx="190" cy="190" rx="118" ry="82" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        <ellipse cx="190" cy="190" rx="46" ry="118" fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
        <ellipse cx="190" cy="190" rx="86" ry="118" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

        {/* Trajectory arcs from Doha HQ */}
        {HUB_NODES.filter((n) => !n.primary).map((node, idx) => {
          const midX = (218 + node.cx) / 2;
          const midY = Math.min(175, node.cy) - 34;
          return (
            <motion.path
              key={node.label}
              d={`M 218 175 Q ${midX} ${midY} ${node.cx} ${node.cy}`}
              fill="none"
              stroke="url(#mm-arc-grad)"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{pathLength: 0, opacity: 0.25}}
              animate={{pathLength: [0, 1, 1], opacity: [0.25, 0.95, 0.45]}}
              transition={{
                duration: 3.4,
                delay: idx * 0.45,
                repeat: Infinity,
                repeatDelay: 1.8,
                ease: 'easeInOut',
              }}
            />
          );
        })}

        {/* Market nodes */}
        {HUB_NODES.map((node) => (
          <g key={node.label}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.primary ? 6 : 3.5}
              fill={node.primary ? '#60A5FA' : '#C4B5FD'}
            />
            {node.primary && (
              <circle
                cx={node.cx}
                cy={node.cy}
                r="13"
                fill="none"
                stroke="#60A5FA"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}
