import { motion } from 'motion/react';

const HEARTS = [
  { id: 1, left: '8%', delay: 0, duration: 3.4, size: 18, color: '#E13B67' },
  { id: 2, left: '22%', delay: 0.5, duration: 3.9, size: 14, color: '#FF7597' },
  { id: 3, left: '38%', delay: 0.2, duration: 3.1, size: 20, color: '#FF4D79' },
  { id: 4, left: '54%', delay: 0.9, duration: 3.7, size: 16, color: '#FB6F92' },
  { id: 5, left: '72%', delay: 0.4, duration: 3.3, size: 22, color: '#E13B67' },
  { id: 6, left: '88%', delay: 0.7, duration: 4.0, size: 15, color: '#FF8FAB' },
];

export function FloatingHearts() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-10"
    >
      {HEARTS.map((h) => (
        <motion.div
          key={h.id}
          initial={{ y: '105vh', opacity: 0, scale: 0.8 }}
          animate={{
            y: '-12vh',
            opacity: [0, 0.85, 0.85, 0],
            x: [0, 14, -14, 8, 0],
            scale: [0.85, 1.1, 1],
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
          style={{ left: h.left, fontSize: h.size, color: h.color }}
          className="absolute"
        >
          ♥
        </motion.div>
      ))}
    </div>
  );
}
