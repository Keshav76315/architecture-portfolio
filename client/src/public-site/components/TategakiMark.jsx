import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/**
 * TategakiMark
 * ------------
 * Subtle vertical Japanese typography accent (縦書き).
 * Uses writing-mode: vertical-rl in Shippori Mincho to anchor
 * monograph chapters with quiet architectural rhythm (間 / Ma).
 */
export default function TategakiMark({
  kanji,
  romaji,
  position = 'right', // 'right' | 'left' | 'inline'
  opacity = 0.22,
  className = '',
  style,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  if (position === 'inline') {
    return (
      <span
        className={`tategaki-inline ${className}`}
        aria-hidden="true"
        style={{ opacity, ...style }}
      >
        {kanji}
      </span>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={`tategaki-margin tategaki-margin--${position} ${className}`}
      aria-hidden="true"
      initial={{ opacity: 0, y: -12 }}
      animate={isInView ? { opacity, y: 0 } : { opacity: 0, y: -12 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      style={style}
    >
      <span className="tategaki-margin__kanji">{kanji}</span>
      {romaji && <span className="tategaki-margin__romaji">{romaji}</span>}
    </motion.div>
  );
}
