import { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';

export default function CursorProjectPreview() {
  const [active, setActive] = useState(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(pointer: fine) and (min-width: 900px)').matches : false
  );

  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  const smoothX = useSpring(mouseX, { stiffness: 320, damping: 26, mass: 0.1 });
  const smoothY = useSpring(mouseY, { stiffness: 320, damping: 26, mass: 0.1 });

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (min-width: 900px)');
    const onChange = () => {
      setIsDesktop(mq.matches);
      if (!mq.matches) setActive(null);
    };
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

    let lastX = -1000;
    let lastY = -1000;

    const hitTest = (x, y) => {
      if (x < 0 || y < 0) return;
      const el = document.elementFromPoint(x, y);
      const target = el?.closest?.('[data-cursor-label]');
      if (target) {
        setActive({
          label: target.getAttribute('data-cursor-label') || 'View',
        });
      } else {
        setActive(null);
      }
    };

    const handleMove = (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      hitTest(e.clientX, e.clientY);
    };

    const handleScroll = () => {
      if (lastX >= 0 && lastY >= 0) hitTest(lastX, lastY);
    };

    const handleLeave = () => setActive(null);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [isDesktop, mouseX, mouseY]);

  useEffect(() => {
    if (active && isDesktop) {
      document.body.classList.add('cursor-none-active');
    } else {
      document.body.classList.remove('cursor-none-active');
    }
    return () => document.body.classList.remove('cursor-none-active');
  }, [active, isDesktop]);

  if (!isDesktop || typeof document === 'undefined') return null;

  return ReactDOM.createPortal(
    <AnimatePresence>
      {active && (
        <motion.div
          key="cursor-bubble"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 380, damping: 26 }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            x: smoothX,
            y: smoothY,
            translateX: '-50%',
            translateY: '-50%',
            pointerEvents: 'none',
            zIndex: 99999,
            width: '5.5rem',
            height: '5.5rem',
            borderRadius: '50%',
            backgroundColor: '#6d5c4e',
            color: '#fbf9f4',
            border: '1px solid rgba(251, 249, 244, 0.35)',
            boxShadow: '0 16px 40px rgba(49, 51, 44, 0.32)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.68rem',
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          {active.label}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
