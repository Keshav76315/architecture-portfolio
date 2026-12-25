import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/**
 * BrushDivider
 * ------------
 * Subtle horizontal Japanese sumi-e dry-brush stroke accent.
 * Animates gently from left to right when scrolled into view,
 * blended seamlessly via mix-blend-mode: multiply.
 */
export default function BrushDivider({
  maxWidth = '18rem',
  align = 'left',
  opacity = 0.55,
  flip = false,
  className = '',
  style,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  const justify =
    align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start';

  return (
    <div
      ref={ref}
      className={`brush-divider ${className}`}
      style={{
        display: 'flex',
        justifyContent: justify,
        pointerEvents: 'none',
        userSelect: 'none',
        ...style,
      }}
      aria-hidden="true"
    >
      <motion.div
        style={{
          width: '100%',
          maxWidth,
          overflow: 'hidden',
          lineHeight: 0,
        }}
        initial={{ clipPath: 'inset(0% 100% 0% 0%)', opacity: 0 }}
        animate={
          isInView
            ? { clipPath: 'inset(0% 0% 0% 0%)', opacity }
            : { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0 }
        }
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src="/ink/brush-divider.webp"
          alt=""
          className="brush-divider__img"
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            transform: flip ? 'scaleX(-1)' : undefined,
          }}
          draggable="false"
        />
      </motion.div>
    </div>
  );
}
