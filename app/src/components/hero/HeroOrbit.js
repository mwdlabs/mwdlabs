import React from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import BrandMark from '../brand/BrandMark';
import './HeroOrbit.css';

/**
 * Visuel du héros : le symbole MWD au centre, en orbite les captures
 * de vraies réalisations. Léger effet de profondeur qui suit la souris.
 */
function HeroOrbit({ projects }) {
  const reduceMotion = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 60, damping: 16 };
  const sx = useSpring(mx, spring);
  const sy = useSpring(my, spring);
  const near = { x: useTransform(sx, (v) => v * 26), y: useTransform(sy, (v) => v * 26) };
  const far = { x: useTransform(sx, (v) => v * -12), y: useTransform(sy, (v) => v * -12) };

  const onPointerMove = (event) => {
    if (reduceMotion || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    mx.set((event.clientX - rect.left) / rect.width - 0.5);
    my.set((event.clientY - rect.top) / rect.height - 0.5);
  };
  const onPointerLeave = () => { mx.set(0); my.set(0); };

  return (
    <div className="horbit" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave} aria-hidden="true">
      <div className="horbit__ring horbit__ring--1" />
      <div className="horbit__ring horbit__ring--2"><span className="horbit__sat" /></div>
      <div className="horbit__ring horbit__ring--3"><span className="horbit__sat horbit__sat--slow" /></div>
      <div className="horbit__glow" />

      <motion.div className="horbit__core" style={far}>
        <BrandMark size={190} animated title="" className="horbit__mark" />
      </motion.div>

      {projects.slice(0, 3).map((project, i) => (
        <motion.div
          key={project.id}
          className={`horbit__card horbit__card--${i + 1}`}
          style={{ ...near, '--card-accent': project.accentColor || '#ff4742' }}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.85, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9 + i * 0.18, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="horbit__float">
            <div className="horbit__bar"><i /><i /><i /></div>
            <img src={project.image} alt="" loading="eager" />
            <span className="horbit__label">{project.title}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default HeroOrbit;
