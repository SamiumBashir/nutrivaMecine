import { Variants } from 'framer-motion'

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5 }
  }
}

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
}

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

export const float: Variants = {
  initial: { y: 0 },
  animate: {
    y: [-10, 10, -10],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
}

export const floatSlow: Variants = {
  initial: { y: 0, x: 0 },
  animate: {
    y: [-15, 15, -15],
    x: [-5, 5, -5],
    transition: {
      duration: 8,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
}

export const pulseGlow: Variants = {
  initial: { boxShadow: '0 0 0 0 rgba(36, 107, 69, 0.4)' },
  animate: {
    boxShadow: ['0 0 0 0 rgba(36, 107, 69, 0.4)', '0 0 30px 10px rgba(36, 107, 69, 0.1)', '0 0 0 0 rgba(36, 107, 69, 0.4)'],
    transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' }
  }
}

export const parallaxY = (speed: number): Variants => ({
  initial: { y: 0 },
  animate: {
    y: [0, -50 * speed, 0],
    transition: { duration: 10 / speed, repeat: Infinity, ease: 'easeInOut' }
  }
})
