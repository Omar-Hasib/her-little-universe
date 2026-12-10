import { motion } from 'framer-motion'

const bits = ['✦', '♡', '✧', '⋆', '❀', '♡', '✦', '✧']
export default function Decorations() {
  return <div className="decorations" aria-hidden="true">
    {bits.map((bit, i) => <motion.span
      key={i}
      className={`float-bit bit-${i}`}
      animate={{ y: [0, -18, 0], rotate: [0, 12, -8, 0], opacity: [0.35, 0.85, 0.35] }}
      transition={{ duration: 5 + i * .55, repeat: Infinity, delay: i * .35, ease: 'easeInOut' }}
    >{bit}</motion.span>)}
  </div>
}