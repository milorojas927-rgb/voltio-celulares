import React from 'react'
import { waLink } from '../data.js'
import { WA } from './Icons.jsx'
export default function WhatsAppFab() {
  return <a className="fab" href={waLink('Hola Voltio, quiero información sobre sus celulares.')} target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp"><WA width="32" height="32" /></a>
}
