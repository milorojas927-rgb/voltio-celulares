import React, { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useCart } from './useCart.js'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Deals from './components/Deals.jsx'
import Catalog from './components/Catalog.jsx'
import ProductModal from './components/ProductModal.jsx'
import Accessories from './components/Accessories.jsx'
import TradeIn from './components/TradeIn.jsx'
import Repair from './components/Repair.jsx'
import Steps from './components/Steps.jsx'
import Faq from './components/Faq.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import WhatsAppFab from './components/WhatsAppFab.jsx'
import Toast from './components/Toast.jsx'

export default function App() {
  const cart = useCart()
  const [open, setOpen] = useState(null)        // producto abierto en la ficha
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState('')

  const addToCart = (item) => {
    cart.add(item)
    setToast(`Agregado: ${item.name}`)
    setTimeout(() => setToast(''), 1800)
  }

  return (
    <>
      <div className="demo">Demostración de una tienda ficticia · precios, contactos y fotos son de ejemplo</div>
      <Navbar count={cart.count} onCart={() => setCartOpen(true)} />
      <main>
        <Hero onShop={() => document.getElementById('catalogo').scrollIntoView()} />
        <Marquee />
        <Deals onOpen={setOpen} />
        <Catalog onOpen={setOpen} onAdd={addToCart} />
        <Accessories onAdd={addToCart} />
        <TradeIn />
        <Repair />
        <Steps />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <AnimatePresence>
        {open && <ProductModal product={open} onClose={() => setOpen(null)} onAdd={(i) => { addToCart(i); setOpen(null) }} />}
        {cartOpen && <CartDrawer cart={cart} onClose={() => setCartOpen(false)} />}
      </AnimatePresence>
      <WhatsAppFab />
      <Toast text={toast} />
    </>
  )
}
