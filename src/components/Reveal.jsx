import React from 'react'
import { motion } from 'framer-motion'
// Aparece suave al entrar en pantalla
export default function Reveal({ children, delay = 0, className, as = 'div' }) {
  const M = motion[as]
  return (
    <M className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.55, delay }}>
      {children}
    </M>
  )
}
