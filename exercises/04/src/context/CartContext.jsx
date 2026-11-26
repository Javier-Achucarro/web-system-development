// Importamos useState (para guardar el estado que cambia) y createContext (para crear el almacén global)
import { useState, createContext } from 'react'

// Creamos el Contexto: define la estructura inicial de los datos y funciones que compartiremos
export const CartContext = createContext({
  cartItems: [],         // Array con los productos que están en el carrito
  addToCart: () => {},      // Función para meter un producto
  removeFromCart: () => {}, // Función para sacar un producto
  updateQuantity: () => {}, // Función para cambiar las unidades de un producto
  clearCart: () => {},      // Función para vaciar el carrito
})

// CartProvider: es el componente "padre" que guarda la información real del carrito
export const CartProvider = ({ children }) => {
  // Estado 'cartItems': contiene la lista viva de productos y 'setCartItems' para actualizarla
  const [cartItems, setCartItems] = useState([])

  // Función que se ejecuta cuando el usuario pulsa "Add to Cart"
  const addToCart = (product) => {
    // Buscamos si el producto ya está en el carrito para no duplicarlo en una fila nueva
    const existing = cartItems.find((item) => item.id === product.id)
    if (existing) {
      // Si ya está: recorremos el carrito y aumentamos en +1 la cantidad ('quantity') del producto encontrado
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      )
    } else {
      // Si NO está: usamos concat para añadirlo al final del array con cantidad inicial de 1
      setCartItems(cartItems.concat({ ...product, quantity: 1 }))
    }
  }

  // Función que se ejecuta al pulsar "Remove": elimina un producto del carrito
  const removeFromCart = (id) => {
    // Con filter guardamos todos los productos EXCEPTO el que tiene el ID que queremos borrar
    setCartItems(cartItems.filter((item) => item.id !== id))
  }

  // Función para aumentar (+) o disminuir (-) las unidades de un producto
  const updateQuantity = (id, quantity) => {
    // Si la cantidad baja a 0 o menos, llamamos a removeFromCart para borrarlo
    if (quantity <= 0) {
      removeFromCart(id)
      return
    }
    // Si es un número válido, actualizamos solo la cantidad del producto con ese id
    setCartItems(
      cartItems.map((item) => (item.id === id ? { ...item, quantity } : item))
    )
  }

  // Función para vaciar la cesta cuando se completa un pedido
  const clearCart = () => {
    // Reseteamos el estado a una lista vacía
    setCartItems([])
  }

  // Entregamos los datos y funciones a través de CartContext.Provider para que los hijos ({children}) los usen
  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart }}
    >
      {children}
    </CartContext.Provider>
  )
}
