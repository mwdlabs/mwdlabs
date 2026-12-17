import React from 'react';
import './ToggleSwitch.css';

/** Interrupteur accessible (role="switch"). Purement présentationnel. */
function ToggleSwitch({ id, checked, disabled, onChange, label }) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      className={`mwd-switch${checked ? ' is-on' : ''}`}
      onClick={() => onChange(!checked)}
    >
      <span className="mwd-switch__thumb" />
    </button>
  );
}

export default ToggleSwitch;
