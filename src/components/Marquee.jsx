import React from 'react'
const B = ['Apple', 'Samsung', 'Xiaomi', 'Motorola', 'Honor', 'Yape', 'Plin', 'Visa', 'Mastercard', 'Delivery en Lima']
export default function Marquee() {
  const row = [...B, ...B]
  return (
    <div className="marquee" aria-label="Marcas y medios de pago">
      <div className="track">{row.map((b, i) => <span key={i}>{b}</span>)}</div>
    </div>
  )
}
