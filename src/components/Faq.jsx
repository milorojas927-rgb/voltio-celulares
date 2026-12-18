import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FAQ } from '../data.js'

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="faq">
      <div className="wrap faqin">
        <h2>Preguntas frecuentes</h2>
        <div>
          {FAQ.map(([q, a], i) => (
            <div key={q} className={'qa' + (open === i ? ' on' : '')}>
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>{q}<i>+</i></button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>{a}</motion.p>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
