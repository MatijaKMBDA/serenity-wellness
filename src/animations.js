export const fadeInUp = {
  hidden:  { opacity: 0, y: 22, transition: { duration: 0.4,  ease: [0.4, 0, 0.2, 1] } },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } },
}

export const zoomIn = {
  hidden:  { opacity: 0, scale: 1.05, transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] } },
  visible: { opacity: 1, scale: 1,    transition: { duration: 1.0,  ease: [0.16, 1, 0.3, 1] } },
}

export const stagger = {
  hidden:  { transition: { staggerChildren: 0.06, staggerDirection: -1 } },
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.04 } },
}
