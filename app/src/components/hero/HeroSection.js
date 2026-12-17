import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import frData from '../../data/data.json';
import enData from '../../data/data.en.json';
import { useTranslation } from '../../hooks/useTranslation';
import HeroOrbit from './HeroOrbit';
import './HeroSection.css';

const COPY = {
  fr: {
    badge: 'Studio web à Montréal · Disponible pour de nouveaux projets',
    title: <>Votre idée mérite mieux qu'un <span className="hero2__accent">template.</span></>,
    sub: "Sites web, applications et automatisations IA conçus sur mesure, pour les entrepreneurs qui refusent de passer inaperçus.",
    primary: 'Parler de mon projet',
    secondary: 'Voir nos réalisations',
    stats: [['projets', 'projets livrés et en ligne'], ['100 %', 'sur mesure, zéro template'], ['24 h', 'pour une réponse']],
  },
  en: {
    badge: 'Montréal web studio · Available for new projects',
    title: <>Your idea deserves better than a <span className="hero2__accent">template.</span></>,
    sub: 'Custom websites, apps and AI automations, built for entrepreneurs who refuse to blend in.',
    primary: "Let's talk about my project",
    secondary: 'See our work',
    stats: [['projects', 'projects delivered and live'], ['100%', 'custom, zero template'], ['24h', 'to hear back']],
  },
};

/** Première section de l'accueil : promesse, appels à l'action et visuel de marque. */
function HeroSection() {
  const { language } = useTranslation();
  const reduceMotion = useReducedMotion();
  const copy = COPY[language] || COPY.fr;
  const projects = (language === 'fr' ? frData : enData).filter((p) => p.featured);
  const [projectsStat, ...otherStats] = copy.stats;
  const stats = [[String(projects.length), projectsStat[1]], ...otherStats];

  const rise = (delay) => (reduceMotion ? {} : {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
  });

  return (
    <section className="hero2">
      <div className="hero2__text">
        <motion.span className="hero2__badge" {...rise(0.1)}>
          <span className="hero2__dot" />
          {copy.badge}
        </motion.span>
        <motion.h1 className="hero2__title" {...rise(0.2)}>{copy.title}</motion.h1>
        <motion.p className="hero2__sub" {...rise(0.35)}>{copy.sub}</motion.p>
        <motion.div className="hero2__ctas" {...rise(0.5)}>
          <Link to="/contact" className="hero-pill-cta">
            {copy.primary}
            <span className="hero-pill-arrow">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </span>
          </Link>
          <Link to="/projects" className="hero2__ghost">{copy.secondary} <span aria-hidden="true">→</span></Link>
        </motion.div>
        <motion.dl className="hero2__stats" {...rise(0.65)}>
          {stats.map(([value, label]) => (
            <div key={label} className="hero2__stat">
              <dt>{value}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
      <div className="hero2__visual">
        <HeroOrbit projects={projects} />
      </div>
    </section>
  );
}

export default HeroSection;
