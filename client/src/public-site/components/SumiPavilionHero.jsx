import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import HankoSeal from './HankoSeal.jsx';

/**
 * SumiPavilionHero
 * ----------------
 * Gallery-grade sumi-e architectural pavilion centerpiece with:
 * - Seamless multiply blend onto warm limestone (#fbf9f4)
 * - Subtle layered parallax depth (faint slowly rotating ensō wash behind
 *   the pavilion + crisp pavilion ink artwork + floating corner ticks)
 * - Smooth spring-driven 3D tilt responding to cursor movement
 * - Calligraphic left-to-right brush-wipe reveal on load & on replay
 */
export default function SumiPavilionHero() {
  const stageRef = useRef(null);
  const [replayKey, setReplayKey] = useState(0);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springX = useSpring(rawX, { stiffness: 120, damping: 20, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 120, damping: 20, mass: 0.4 });

  // Subtle 3D architectural tilt
  const rotateY = useTransform(springX, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [5, -5]);

  // Layered depth offsets (enso shifts gently opposite the pavilion)
  const ensoX = useTransform(springX, [-0.5, 0.5], [14, -14]);
  const ensoY = useTransform(springY, [-0.5, 0.5], [10, -10]);
  const artX = useTransform(springX, [-0.5, 0.5], [-8, 8]);
  const artY = useTransform(springY, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e) => {
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const handleReplay = () => setReplayKey((k) => k + 1);

  return (
    <div
      ref={stageRef}
      className="sumi-showcase"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Subtle architectural monograph registration hairlines */}
      <span className="sumi-stage__tick sumi-stage__tick--tl" aria-hidden="true" />
      <span className="sumi-stage__tick sumi-stage__tick--tr" aria-hidden="true" />
      <span className="sumi-stage__tick sumi-stage__tick--bl" aria-hidden="true" />
      <span className="sumi-stage__tick sumi-stage__tick--br" aria-hidden="true" />

      <div className="sumi-showcase__viewport" onClick={handleReplay} title="Click to replay brush reveal">
        {/* Background faint drifting ensō circle for serene depth */}
        <motion.img
          src="/ink/enso-accent.webp"
          alt=""
          aria-hidden="true"
          className="sumi-showcase__enso"
          style={{ x: ensoX, y: ensoY }}
          animate={{ rotate: 360 }}
          transition={{ duration: 42, ease: 'linear', repeat: Infinity }}
          draggable="false"
        />

        {/* Primary 3D-tilting Sumi-e Courtyard Pavilion Illustration */}
        <motion.div
          key={replayKey}
          className="sumi-showcase__tilt"
          style={{ rotateX, rotateY, x: artX, y: artY }}
          initial={{ clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.4 }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          transition={{
            clipPath: { duration: 1.55, ease: [0.22, 1, 0.36, 1] },
            opacity: { duration: 0.9, ease: 'easeOut' },
          }}
        >
          <img
            src="/ink/pavilion-hero.webp"
            alt="Minimalist Japanese sumi-e ink illustration of a courtyard pavilion"
            className="sumi-showcase__art"
            draggable="false"
          />
        </motion.div>
      </div>

      <div className="sumi-stage__caption">
        <span
          className="font-mono"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.55rem',
            fontSize: '0.64rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--on-surface-variant)',
          }}
        >
          <HankoSeal char="建" label="Ken — Architecture" size={18} />
          <span>Fig. 01 — Courtyard Pavilion Ink Study</span>
        </span>
        <button type="button" onClick={handleReplay} className="sumi-stage__replay">
          Replay Ink ↻
        </button>
      </div>
    </div>
  );
}
