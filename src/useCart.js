import { useEffect, useState } from 'react'

// Carrito guardado en el navegador del visitante
export function useCart() {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('voltio-cart-v2')) || [] } catch { return [] }
  })
  useEffect(() => {
    try { localStorage.setItem('voltio-cart-v2', JSON.stringify(items)) } catch {}
  }, [items])

  const add = (item) => setItems((list) => {
    const i = list.findIndex((x) => x.key === item.key)
    if (i < 0) return [...list, { ...item, qty: 1 }]
    return list.map((x, j) => (j === i ? { ...x, qty: x.qty + 1 } : x))
  })
  const change = (key, d) => setItems((list) =>
    list.map((x) => (x.key === key ? { ...x, qty: x.qty + d } : x)).filter((x) => x.qty > 0))
  const clear = () => setItems([])
  const count = items.reduce((s, x) => s + x.qty, 0)
  const total = items.reduce((s, x) => s + x.qty * x.price, 0)
  return { items, add, change, clear, count, total }
}
