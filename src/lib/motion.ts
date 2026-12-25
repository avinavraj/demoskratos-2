import type { Transition } from 'framer-motion';

/**
 * Shared calm-luxury motion choreography.
 * Inspired by architectural doors, heavy linen drapery, and dimmers — never bouncy.
 */
export const LUXE_EASE = [0.22, 1, 0.36, 1] as const;

export const luxeTransition: Transition = {
  duration: 0.72,
  ease: LUXE_EASE,
};

export const microTransition: Transition = {
  duration: 0.32,
  ease: LUXE_EASE,
};

export const drawerTransition: Transition = {
  duration: 0.44,
  ease: LUXE_EASE,
};
