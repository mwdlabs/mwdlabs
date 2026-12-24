import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import frData from '../../data/data.json';
import enData from '../../data/data.en.json';
import { useTranslation } from '../../hooks/useTranslation';
import LaptopMockup from '../../components/laptop/LaptopMockup';
import './FeaturedProjects.css';

const AUTOPLAY_SECONDS = 6;

/**
 * Vitrine de l'accueil : un grand laptop dont l'écran fait défiler
 * les réalisations mises en avant. Onglets cliquables + lecture automatique.
 */
const FeaturedProjects = () => {
  const { t, language } = useTranslation();
  const reduceMotion = useReducedMotion();
  const projects = (language === 'fr' ? frData : enData).filter((p) => p.featured);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => { setActiveIndex(0); }, [language]);

  if (projects.length === 0) return null;

  const active = projects[activeIndex] || projects[0];
  const accent = active.accentColor || '#ff4742';
  const goTo = (index) => setActiveIndex((index + projects.length) % projects.length);
  const autoplay = !reduceMotion && projects.length > 1;
  const isFr = language === 'fr';

  return (
    <section
      className="fps"
      style={{ '--fps-accent': accent }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      <div className="fps__stage">
        <button type="button" className="fps__arrow fps__arrow--prev" onClick={() => goTo(activeIndex - 1)} aria-label={isFr ? 'Projet précédent' : 'Previous project'}>‹</button>
        <LaptopMockup image={active.image} alt={active.title} url={active.link} accent={accent} priority />
        <button type="button" className="fps__arrow fps__arrow--next" onClick={() => goTo(activeIndex + 1)} aria-label={isFr ? 'Projet suivant' : 'Next project'}>›</button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          className="fps__info"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          aria-live="polite"
        >
          <span className="fps__type">{active.type}</span>
          <h3 className="fps__title">{active.title}</h3>
          <p className="fps__desc">{active.shortDescription}</p>
          <div className="fps__actions">
            {active.link && (
              <a className="fps__btn fps__btn--primary" href={active.link} target="_blank" rel="noopener noreferrer">
                {t('projects.visitSite')} <span aria-hidden="true">↗</span>
              </a>
            )}
            <Link className="fps__btn fps__btn--ghost" to={`/project/${active.id}`}>
              {t('projects.caseStudy')} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="fps__tabs" role="tablist">
        {projects.map((project, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`fps__tab${isActive ? ' is-active' : ''}`}
              style={{ '--tab-accent': project.accentColor || '#ff4742' }}
              onClick={() => goTo(index)}
            >
              <span className="fps__tab-num">{String(index + 1).padStart(2, '0')}</span>
              <span className="fps__tab-title">{project.title}</span>
              <span className="fps__tab-track" aria-hidden="true">
                {isActive && (
                  <span
                    className={`fps__tab-progress${autoplay ? ' is-running' : ''}`}
                    style={{
                      animationDuration: `${AUTOPLAY_SECONDS}s`,
                      animationPlayState: paused ? 'paused' : 'running',
                    }}
                    onAnimationEnd={() => goTo(activeIndex + 1)}
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default FeaturedProjects;
