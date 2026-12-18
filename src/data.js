// ─── Configuración de la tienda (cambiar aquí para personalizar la tienda) ───
export const STORE = {
  name: 'Voltio Celulares',
  whatsapp: '51955555555',            // número de ejemplo
  phoneText: '+51 955 555 555',
  email: 'ventas@voltio-ejemplo.pe',
  address: 'Av. Ejemplo 123, Lima',
  hours: 'Lun a sáb 10:00 a 20:00 · Dom 11:00 a 17:00',
}

export const img = (n) => `./img/${n}.jpg`

export const waLink = (text) =>
  `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(text)}`

export const soles = (n) => 'S/ ' + n.toLocaleString('es-PE')

// ─── Catálogo (precios de ejemplo) ───
// storage: [capacidad, precio adicional]
export const PRODUCTS = [
  { id: 'ip15', brand: 'Apple', name: 'iPhone 15', photo: 'p_iphone_silver', price: 3499, old: 3899, tag: 'Más vendido',
    colors: ['#1d1d1f', '#e3e4e5', '#f9d6de'], storage: [['128 GB', 0], ['256 GB', 450]],
    specs: { Pantalla: '6.1" OLED', Cámara: '48 MP', Batería: 'Todo el día', Chip: 'A16 Bionic' }, rating: 4.9 },
  { id: 'ip13', brand: 'Apple', name: 'iPhone 13', photo: 'p_iphone_grey', price: 2299, tag: 'Precio top',
    colors: ['#1d1d1f', '#f2f2f2', '#2f5d8a'], storage: [['128 GB', 0], ['256 GB', 380]],
    specs: { Pantalla: '6.1" OLED', Cámara: '12 MP doble', Batería: 'Hasta 19 h video', Chip: 'A15 Bionic' }, rating: 4.8 },
  { id: 's24', brand: 'Samsung', name: 'Galaxy S24', photo: 'p_android_black', price: 2899, old: 3299, tag: 'Nuevo',
    colors: ['#1c1c1e', '#cfc3e8', '#f1e2a6'], storage: [['256 GB', 0], ['512 GB', 500]],
    specs: { Pantalla: '6.2" AMOLED 120 Hz', Cámara: '50 MP triple', Batería: '4000 mAh', Chip: 'Exynos 2400' }, rating: 4.8 },
  { id: 'a35', brand: 'Samsung', name: 'Galaxy A35 5G', photo: 'p_android_white', price: 1199, old: 1399, tag: 'Oferta',
    colors: ['#1f2433', '#c9d7f2', '#f4f4f4'], storage: [['128 GB', 0], ['256 GB', 200]],
    specs: { Pantalla: '6.6" Super AMOLED', Cámara: '50 MP', Batería: '5000 mAh', Chip: 'Exynos 1380' }, rating: 4.6 },
  { id: 'rn13', brand: 'Xiaomi', name: 'Redmi Note 13 Pro', photo: 'p_gradient', price: 1099, old: 1249, tag: 'Oferta',
    colors: ['#ff8a3d', '#2b2b2b', '#7aa7ff'], storage: [['256 GB', 0], ['512 GB', 220]],
    specs: { Pantalla: '6.67" AMOLED 120 Hz', Cámara: '200 MP', Batería: '5000 mAh', Carga: '67 W' }, rating: 4.7 },
  { id: 'r13c', brand: 'Xiaomi', name: 'Redmi 13C', photo: 'p_black_wood', price: 449,
    colors: ['#1b1b1b', '#5fb4a2', '#9ab0d9'], storage: [['128 GB', 0], ['256 GB', 90]],
    specs: { Pantalla: '6.74" 90 Hz', Cámara: '50 MP', Batería: '5000 mAh', RAM: '4 GB' }, rating: 4.4 },
  { id: 'mg54', brand: 'Motorola', name: 'Moto G54 5G', photo: 'p_homescreen', price: 899,
    colors: ['#16213a', '#b8e0d2', '#e9e9e9'], storage: [['256 GB', 0]],
    specs: { Pantalla: '6.5" 120 Hz', Cámara: '50 MP con OIS', Batería: '5000 mAh', RAM: '8 GB' }, rating: 4.5 },
  { id: 'hx8', brand: 'Honor', name: 'Honor X8b', photo: 'p_white_pink', price: 1049, tag: 'Nuevo',
    colors: ['#e8e8ea', '#1a1a1a', '#b9d8c8'], storage: [['256 GB', 0], ['512 GB', 180]],
    specs: { Pantalla: '6.7" AMOLED', Cámara: '108 MP', Batería: '4500 mAh', Carga: '35 W' }, rating: 4.5 },
  { id: 'ip11', brand: 'Apple', name: 'iPhone 11 reacondicionado', photo: 'p_iphone_old', price: 1199, tag: 'Garantía 6 meses',
    colors: ['#1d1d1f', '#f2f2f2'], storage: [['64 GB', 0], ['128 GB', 150]],
    specs: { Pantalla: '6.1" Liquid Retina', Cámara: '12 MP doble', Estado: 'Grado A', Chip: 'A13 Bionic' }, rating: 4.6 },
]

export const ACCESSORIES = [
  { id: 'cg', name: 'Cargador rápido 25 W', desc: 'USB-C con cable', price: 59 },
  { id: 'mi', name: 'Mica de vidrio 9H', desc: 'Instalación gratis', price: 25 },
  { id: 'ca', name: 'Case antigolpes', desc: 'Transparente reforzado', price: 35 },
  { id: 'au', name: 'Audífonos Bluetooth', desc: 'Estuche de carga', price: 89 },
  { id: 'pb', name: 'Power bank 10 000 mAh', desc: 'Carga dos equipos', price: 79 },
]

export const REPAIRS = [
  ['Cambio de pantalla', 'desde S/ 120', '1 a 2 horas'],
  ['Cambio de batería', 'desde S/ 80', '45 minutos'],
  ['Pin de carga', 'desde S/ 50', '1 hora'],
  ['Software y respaldo', 'desde S/ 40', 'mismo día'],
  ['Diagnóstico', 'gratis', '15 minutos'],
]

// Calculadora de parte de pago (valores de referencia de ejemplo)
export const TRADEIN = {
  'iPhone 11': 650, 'iPhone 12': 900, 'iPhone 13': 1250, 'Galaxy S21': 600,
  'Galaxy A54': 450, 'Redmi Note 12': 300, 'Moto G73': 280, 'Otro modelo': 150,
}
export const CONDITION = [['Como nuevo', 1], ['Buen estado', 0.8], ['Pantalla rayada', 0.6], ['Pantalla rota', 0.35]]

export const FAQ = [
  ['¿Los equipos son nuevos y originales?', 'Sí. Los equipos nuevos llegan sellados, con caja y garantía de 12 meses con la tienda. Los reacondicionados se indican en su ficha y tienen 6 meses de garantía.'],
  ['¿Cuánto cuesta el delivery?', 'S/ 10 en Lima Moderna y S/ 15 en el resto de Lima. Gratis en compras desde S/ 1,500. Llega el mismo día si pides antes de las 4 p. m.'],
  ['¿Puedo pagar en cuotas?', 'Sí, con tarjeta de crédito en cuotas según tu banco. También aceptamos Yape, Plin y transferencia.'],
  ['¿Reciben mi celular usado como parte de pago?', 'Sí. Usa la calculadora de esta página para una idea del valor y envíanos fotos por WhatsApp para la cotización final.'],
  ['¿Emiten boleta o factura?', 'Sí, emitimos boleta o factura electrónica en todas las compras.'],
]

// Créditos de fotos: Open Images Dataset (Google), licencia CC BY 2.0. Requiere atribución.
export const PHOTO_CREDITS = [
 [
  "p_white_pink.jpg",
  "Nori Norisa",
  "https://www.flickr.com/photos/norisa/15317145603"
 ],
 [
  "p_iphone_silver.jpg",
  "D@LY3D",
  "https://www.flickr.com/photos/daly3d/9718047231"
 ],
 [
  "p_iphone_grey.jpg",
  "Yutaka Tsutano",
  "https://www.flickr.com/photos/ivyfield/8032182566"
 ],
 [
  "p_android_black.jpg",
  "iannnnn",
  "https://www.flickr.com/photos/iannnnn/16296906768"
 ],
 [
  "p_android_white.jpg",
  "wizardjournal",
  "https://www.flickr.com/photos/85799360@N06/7906053642"
 ],
 [
  "p_gradient.jpg",
  "whatleydude",
  "https://www.flickr.com/photos/whatleydude/13456340005"
 ],
 [
  "p_black_wood.jpg",
  "tonnodog",
  "https://www.flickr.com/photos/toniodog/8554510526"
 ],
 [
  "p_homescreen.jpg",
  "Rainer Stropek",
  "https://www.flickr.com/photos/rainerstropek/11710150025"
 ],
 [
  "hero.jpg",
  "Vernon Chan",
  "https://www.flickr.com/photos/vernieman/7139613405"
 ],
 [
  "p_iphone_old.jpg",
  "Ginny Lacey Gorman",
  "https://www.flickr.com/photos/ginnylgorman/11220364134"
 ],
 [
  "lifestyle.jpg",
  "Mozilla in Europe",
  "https://www.flickr.com/photos/mozillaeu/6941130991"
 ],
 [
  "workspace.jpg",
  "Linusblanket17",
  "https://www.flickr.com/photos/linusblanket17/16101820225"
 ],
 [
  "glass.jpg",
  "Microsiervos",
  "https://www.flickr.com/photos/microsiervos/15536833035"
 ]
]
