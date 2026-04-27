import React from 'react';
import { motion } from 'framer-motion';

// SVG Japanese transparent wagasa umbrella drawn purely in code
const JapaneseUmbrella = () => (
  <svg
    viewBox="0 0 400 420"
    width="320"
    height="340"
    xmlns="http://www.w3.org/2000/svg"
    style={{ filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.4))' }}
  >
    {/* Umbrella canopy - semi transparent, rain-speckled */}
    <defs>
      <radialGradient id="canopyGrad" cx="50%" cy="30%" r="70%">
        <stop offset="0%" stopColor="rgba(200,230,255,0.55)" />
        <stop offset="60%" stopColor="rgba(160,200,240,0.35)" />
        <stop offset="100%" stopColor="rgba(100,160,210,0.25)" />
      </radialGradient>
      <radialGradient id="highlightGrad" cx="35%" cy="20%" r="40%">
        <stop offset="0%" stopColor="rgba(255,255,255,0.6)" />
        <stop offset="100%" stopColor="rgba(255,255,255,0)" />
      </radialGradient>
      <filter id="glassBlur">
        <feGaussianBlur stdDeviation="1.5" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>

    {/* Main canopy dome */}
    <ellipse cx="200" cy="155" rx="185" ry="130" fill="url(#canopyGrad)" stroke="rgba(180,210,240,0.5)" strokeWidth="1.5" />
    
    {/* Inner highlight reflection */}
    <ellipse cx="155" cy="100" rx="90" ry="55" fill="url(#highlightGrad)" />

    {/* Outer rim edge */}
    <path d="M 15 155 Q 100 290 200 305 Q 300 290 385 155" 
          fill="none" stroke="rgba(180,210,240,0.8)" strokeWidth="2.5" strokeLinecap="round" />

    {/* Scalloped edge panels */}
    {[...Array(12)].map((_, i) => {
      const angle = (i / 12) * Math.PI;
      const x1 = 200 + 183 * Math.cos(Math.PI - angle);
      const y1 = 155 + 128 * Math.sin(Math.PI - angle) * 0.7;
      const x2 = 200 + 195 * Math.cos(Math.PI - angle);
      const y2 = 155 + 140 * Math.sin(Math.PI - angle) * 0.7;
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
        stroke="rgba(160,200,230,0.7)" strokeWidth="2" strokeLinecap="round" />;
    })}

    {/* Bamboo ribs (8 ribs) */}
    {[...Array(9)].map((_, i) => {
      const t = (i / 8);
      const angle = t * Math.PI;
      const ex = 200 + 183 * Math.cos(Math.PI - angle);
      const ey = 155 + 128 * Math.sin(Math.PI - angle) * 0.75;
      // Control point for bamboo curve
      const cx1 = 200 + 90 * Math.cos(Math.PI - angle);
      const cy1 = 155 - 20 + 60 * Math.sin(Math.PI - angle) * 0.5;
      return <path key={i}
        d={`M 200 155 Q ${cx1} ${cy1} ${ex} ${ey}`}
        fill="none" stroke="#c8a96e" strokeWidth="2.2" strokeLinecap="round"
        opacity="0.9"
      />;
    })}

    {/* Center hub */}
    <circle cx="200" cy="155" r="10" fill="#b8933e" stroke="#e8c87e" strokeWidth="2" />
    <circle cx="200" cy="155" r="5" fill="#d4aa55" />

    {/* Handle pole */}
    <line x1="200" y1="165" x2="200" y2="420" stroke="#c8a96e" strokeWidth="5" strokeLinecap="round" />
    {/* Handle curve at bottom */}
    <path d="M 200 400 Q 210 420 228 418" fill="none" stroke="#b8933e" strokeWidth="5" strokeLinecap="round" />

    {/* Raindrops on canopy */}
    {[
      [130, 120], [160, 95], [240, 85], [290, 110], [175, 140],
      [310, 135], [105, 148], [250, 160], [220, 108], [80, 160]
    ].map(([x, y], i) => (
      <ellipse key={i} cx={x} cy={y} rx="3" ry="4.5" fill="rgba(255,255,255,0.45)" />
    ))}

    {/* Rim accent line */}
    <path d="M 15 155 Q 100 285 200 300 Q 300 285 385 155"
      fill="none" stroke="rgba(200,230,255,0.4)" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

export default JapaneseUmbrella;
