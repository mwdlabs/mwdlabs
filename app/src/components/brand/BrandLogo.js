import React from 'react';
import BrandMark from './BrandMark';
import './BrandLogo.css';

/** Logo complet : symbole + « MWD / LABS ». `layout` = horizontal | stacked. */
function BrandLogo({ size = 40, layout = 'horizontal', className = '' }) {
  return (
    <span className={`brand-logo brand-logo--${layout} ${className}`}>
      <BrandMark size={size} title="" />
      <span className="brand-logo__word" aria-label="MWD Labs">
        <span className="brand-logo__mwd">MWD</span>
        <span className="brand-logo__labs">LABS</span>
      </span>
    </span>
  );
}

export default BrandLogo;
