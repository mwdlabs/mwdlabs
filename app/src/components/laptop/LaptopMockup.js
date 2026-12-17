import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { usePointerTilt } from './usePointerTilt';
import './LaptopMockup.css';

const getDomain = (url) => {
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return 'mwdlabs.ca'; }
};

/**
 * Ordinateur portable en CSS qui affiche la capture d'un site.
 * - le couvercle s'ouvre quand il entre à l'écran
 * - il s'incline doucement en suivant la souris
 * - la capture change en fondu si `image` change
 */
function LaptopMockup({ image, alt, url, accent = '#ff4742', priority = false, className = '' }) {
  const reduceMotion = useReducedMotion();
  const { rotateX, rotateY, glare, handlers } = usePointerTilt(6, !reduceMotion);

  return (
    <div className={`lt-stage ${className}`} style={{ '--lt-accent': accent }} {...handlers}>
      <div className="lt-stage__glow" aria-hidden="true" />
      <motion.div className="lt" style={{ rotateX, rotateY }}>
        <motion.div
          className="lt__lid"
          initial={reduceMotion ? false : { rotateX: -78, opacity: 0.4 }}
          whileInView={{ rotateX: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="lt__bezel">
            <span className="lt__camera" aria-hidden="true" />
            <div className="lt__screen">
              <div className="lt__browser" aria-hidden="true">
                <span className="lt__dot lt__dot--r" />
                <span className="lt__dot lt__dot--y" />
                <span className="lt__dot lt__dot--g" />
                <span className="lt__url">
                  <svg viewBox="0 0 24 24" width="9" height="9" fill="none" stroke="currentColor" strokeWidth="2.6"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
                  {getDomain(url)}
                </span>
              </div>
              <div className="lt__viewport">
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.img
                    key={image}
                    src={image}
                    alt={alt}
                    loading={priority ? 'eager' : 'lazy'}
                    className="lt__shot"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  />
                </AnimatePresence>
              </div>
              <motion.div className="lt__glare" style={{ background: glare }} aria-hidden="true" />
            </div>
          </div>
        </motion.div>
        <div className="lt__base" aria-hidden="true">
          <span className="lt__notch" />
        </div>
      </motion.div>
      <div className="lt-stage__shadow" aria-hidden="true" />
    </div>
  );
}

export default LaptopMockup;
