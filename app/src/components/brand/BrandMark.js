import React, { useId } from 'react';
import './BrandMark.css';

/**
 * Symbole MWD Labs : un « M » en réseau de nœuds dans un losange.
 * Même géométrie que l'écran de chargement, en version pleine et plus lisible.
 */
const M_PATH = 'M-15 17V-17L0 5L15-17V17';
const NODES = [
  { x: -15, y: -17, tone: 'hot' },
  { x: 0, y: 5, tone: 'hot' },
  { x: 15, y: -17, tone: 'hot' },
  { x: -15, y: 17, tone: 'deep' },
  { x: 15, y: 17, tone: 'deep' },
];

function BrandMark({ size = 40, animated = false, title = 'MWD Labs', className = '' }) {
  const uid = useId().replace(/:/g, '');
  const stroke = `mwd-stroke-${uid}`;
  const fill = `mwd-fill-${uid}`;
  const edge = `mwd-edge-${uid}`;

  return (
    <svg
      className={`brand-mark${animated ? ' brand-mark--animated' : ''} ${className}`}
      width={size}
      height={size}
      viewBox="-32 -32 64 64"
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id={stroke} x1="0" y1="-18" x2="0" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ff7a75" />
          <stop offset="1" stopColor="#d42a27" />
        </linearGradient>
        <linearGradient id={fill} x1="-22" y1="-22" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ff4742" stopOpacity="0.22" />
          <stop offset="1" stopColor="#7a1515" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id={edge} x1="-22" y1="-22" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ff6b66" />
          <stop offset="1" stopColor="#ff4742" stopOpacity="0.25" />
        </linearGradient>
      </defs>

      <g transform="rotate(45)">
        <rect className="brand-mark__diamond" x="-22" y="-22" width="44" height="44" rx="7"
          fill={`url(#${fill})`} stroke={`url(#${edge})`} strokeWidth="1.6" />
      </g>
      <path className="brand-mark__m" d={M_PATH} fill="none" stroke={`url(#${stroke})`}
        strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      {NODES.map((node, i) => (
        <g key={i} className="brand-mark__node" style={{ '--i': i }}>
          <circle cx={node.x} cy={node.y} r="4.3" fill={node.tone === 'hot' ? '#ff4742' : '#a32d2d'} />
          <circle cx={node.x} cy={node.y} r="1.7" fill={node.tone === 'hot' ? '#fff1f1' : '#f6a3a3'} />
        </g>
      ))}
    </svg>
  );
}

export default BrandMark;
