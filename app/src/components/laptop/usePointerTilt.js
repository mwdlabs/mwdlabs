import { useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * Inclinaison 3D qui suit le pointeur.
 * Retourne les valeurs animées et les gestionnaires à poser sur l'élément.
 */
export function usePointerTilt(maxDeg = 7, enabled = true) {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 140, damping: 18, mass: 0.6 };
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-maxDeg, maxDeg]), spring);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [maxDeg * 0.6, -maxDeg * 0.6]), spring);
  const glare = useTransform(px, (x) => {
    const pos = Math.round((x + 0.5) * 60 + 20);
    return `linear-gradient(115deg, transparent ${pos - 22}%, rgba(255,255,255,0.10) ${pos}%, transparent ${pos + 16}%)`;
  });

  const onPointerMove = (event) => {
    if (!enabled || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
  };
  const onPointerLeave = () => { px.set(0); py.set(0); };

  return { rotateX, rotateY, glare, handlers: { onPointerMove, onPointerLeave } };
}
