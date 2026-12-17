import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import LaptopMockup from '../laptop/LaptopMockup';
import { useTranslation } from '../../hooks/useTranslation';
import './ProjectShowcaseRow.css';

/**
 * Une réalisation présentée en grand : laptop d'un côté, récit de l'autre.
 * `reversed` alterne la mise en page d'une ligne à l'autre.
 */
function ProjectShowcaseRow({ project, index, total, typeLabel, reversed }) {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();
  const number = String(index + 1).padStart(2, '0');
  const accent = project.accentColor || '#ff4742';
  const reveal = reduceMotion ? {} : {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 },
  };

  return (
    <article className={`psr${reversed ? ' psr--reversed' : ''}`} style={{ '--psr-accent': accent }}>
      <div className="psr__media">
        {project.link ? (
          <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`${t('projects.visitSite')} ${project.title}`}>
            <LaptopMockup image={project.image} alt={project.title} url={project.link} accent={accent} priority={index === 0} />
          </a>
        ) : (
          <LaptopMockup image={project.image} alt={project.title} url={project.link} accent={accent} priority={index === 0} />
        )}
      </div>

      <motion.div className="psr__info" {...reveal}>
        <div className="psr__meta">
          <span className="psr__index">{number}<span> / {String(total).padStart(2, '0')}</span></span>
          <span className="psr__type">{typeLabel}</span>
          {project.link && <span className="psr__live"><span className="psr__live-dot" />Live</span>}
        </div>

        <h2 className="psr__title">{project.title}</h2>
        <p className="psr__desc">{project.shortDescription}</p>

        {project.technologies?.length > 0 && (
          <ul className="psr__tech" aria-label={t('projects.techStack')}>
            {project.technologies.map((tech) => <li key={tech}>{tech}</li>)}
          </ul>
        )}

        <div className="psr__actions">
          {project.link && (
            <a className="psr__btn psr__btn--primary" href={project.link} target="_blank" rel="noopener noreferrer">
              {t('projects.visitSite')} <span aria-hidden="true">↗</span>
            </a>
          )}
          <Link className="psr__btn psr__btn--ghost" to={`/project/${project.id}`}>
            {t('projects.caseStudy')} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </motion.div>
    </article>
  );
}

export default ProjectShowcaseRow;
