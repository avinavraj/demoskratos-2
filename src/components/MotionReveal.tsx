import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { LUXE_EASE } from '../lib/motion';

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function MotionReveal({ children, className, delay = 0 }: MotionRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.72, delay, ease: LUXE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
