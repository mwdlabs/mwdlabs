import React, { useEffect } from 'react';
import ConsentGate from '../cookies/ConsentGate';
import { CATEGORY_IDS } from '../../consent/cookieCategories';

const CALENDLY_SCRIPT = 'https://assets.calendly.com/assets/external/widget.js';
export const CALENDLY_URL = 'https://calendly.com/mwdlabs-contact/30min';

/** Widget Calendly brut : charge le script et initialise l'agenda. */
function CalendlyWidget({ url }) {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = CALENDLY_SCRIPT;
    script.async = true;
    document.body.appendChild(script);
    return () => { script.remove(); };
  }, []);

  return (
    <div
      className="calendly-inline-widget"
      data-url={url}
      style={{ minWidth: '320px', height: '700px' }}
    />
  );
}

/** Agenda Calendly affiché seulement si les cookies de préférences sont acceptés. */
function CalendlyEmbed({ primaryColor = 'ff1a00' }) {
  const url = `${CALENDLY_URL}?primary_color=${primaryColor}`;
  return (
    <ConsentGate category={CATEGORY_IDS.PREFERENCES} provider="Calendly" fallbackUrl={CALENDLY_URL} minHeight={420}>
      <CalendlyWidget url={url} />
    </ConsentGate>
  );
}

export default CalendlyEmbed;
