import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Petal {
  id: number;
  x: number;
  delay: number;
  duration: number;
  size: number;
  rotation: number;
  drift: number;
  color: string;
  shape: 'petal' | 'fleck';
}

const PETAL_COLORS = [
  '#D8A7A7', // muted rose
  '#E8D9B8', // cream gardenia
  '#C7A35D', // antique gold
  '#9CAF98', // soft sage leaf
  '#B85D63', // deep rose
];

interface PetalConfettiProps {
  triggerKey: number;
}

export function PetalConfetti({ triggerKey }: PetalConfettiProps) {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    if (triggerKey <= 0) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const generated: Petal[] = Array.from({ length: 28 }, (_, i) => ({
      id: triggerKey * 100 + i,
      x: 8 + Math.random() * 84,
      delay: Math.random() * 0.65,
      duration: 2.8 + Math.random() * 1.8,
      size: i % 3 === 0 ? 7 + Math.random() * 5 : 10 + Math.random() * 7,
      rotation: Math.random() * 360,
      drift: (Math.random() - 0.5) * 140,
      color: PETAL_COLORS[i % PETAL_COLORS.length],
      shape: i % 3 === 0 ? 'fleck' : 'petal',
    }));

    setPetals(generated);
    const timer = window.setTimeout(() => {
      setPetals([]);
    }, 5200);

    return () => window.clearTimeout(timer);
  }, [triggerKey]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      aria-hidden="true"
    >
      <AnimatePresence>
        {petals.map((p) => (
          <motion.div
            key={p.id}
            initial={{
              opacity: 0,
              y: -30,
              x: `${p.x}vw`,
              rotate: p.rotation,
              scale: 0.6,
            }}
            animate={{
              opacity: [0, 0.92, 0.9, 0],
              y: '105vh',
              x: `calc(${p.x}vw + ${p.drift}px)`,
              rotate: p.rotation + (p.drift > 0 ? 220 : -220),
              scale: 1,
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: p.size,
              height: p.shape === 'petal' ? p.size * 1.35 : p.size * 0.7,
              backgroundColor: p.color,
              borderRadius:
                p.shape === 'petal' ? '60% 40% 65% 35% / 70% 30% 70% 30%' : '2px',
              boxShadow: '0 1px 3px rgba(35, 31, 29, 0.08)',
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
