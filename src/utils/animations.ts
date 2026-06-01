import type { Variants } from 'motion/react'

export const appTransition = {
  duration: 0.22,
  ease: [0.22, 1, 0.36, 1],
} as const

export const springTransition = {
  damping: 22,
  stiffness: 340,
  type: 'spring',
} as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, transition: appTransition, y: 0 },
  exit: { opacity: 0, transition: { duration: 0.14 }, y: -8 },
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.04,
    },
  },
}

export const cardReveal: Variants = {
  hidden: { opacity: 0, scale: 0.985, y: 18 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: springTransition,
    y: 0,
  },
}

export const selectedPop: Variants = {
  idle: { scale: 1 },
  selected: {
    scale: [1, 1.16, 1],
    transition: { duration: 0.28, ease: [0.34, 1.56, 0.64, 1] },
  },
}

export const buttonTap = {
  scale: 0.97,
}
