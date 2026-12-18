import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
export default function Toast({ text }) {
  return (
    <AnimatePresence>
      {text && <motion.div className="toast" role="status" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}>{text}</motion.div>}
    </AnimatePresence>
  )
}
