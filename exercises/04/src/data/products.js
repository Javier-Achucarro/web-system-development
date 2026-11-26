// Array de objetos que simula nuestra base de datos de productos en la tienda
const products = [
  // Cada producto contiene: id (identificador único), name (nombre), price (precio) y description (descripción)
  { id: '1', name: 'Laptop', price: 999.99, description: 'Powerful laptop for work and play.' },
  { id: '2', name: 'Mouse', price: 25.5, description: 'Wireless ergonomic mouse with silent clicks.' },
  { id: '3', name: 'Keyboard', price: 75.0, description: 'Mechanical keyboard with backlight.' },
  { id: '4', name: 'Monitor', price: 189.9, description: '24-inch Full HD monitor.' },
]

// Exportamos los productos para que puedan importarse en el Catálogo y en la página de Detalle
export default products
