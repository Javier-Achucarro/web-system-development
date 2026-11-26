// Importamos useState (para gestionar el nombre y el mensaje de compra) y useContext (para el carrito)
import { useState, useContext } from 'react'
// Importamos el contexto del carrito para acceder y modificar sus productos
import { CartContext } from '../context/CartContext'

// Componente Cart: gestiona la página de la cesta, el total del pedido y el formulario de compra
const Cart = () => {
  // Extraemos las funciones y datos que necesitamos del CartContext
  const { cartItems, updateQuantity, removeFromCart, clearCart } = useContext(CartContext)
  // Estado local para guardar el nombre que escribe el cliente en el formulario
  const [customerName, setCustomerName] = useState('')
  // Estado local para guardar el mensaje de confirmación cuando se completa la compra
  const [confirmation, setConfirmation] = useState('')

  // Variable acumuladora para calcular el precio total del carrito
  let total = 0
  // Recorremos los artículos del carrito para sumar (precio * cantidad) de cada uno
  for (let i = 0; i < cartItems.length; i++) {
    total = total + cartItems[i].price * cartItems[i].quantity
  }

  // Función que se ejecuta cuando el cliente escribe en el campo de texto de su nombre
  const handleNameChange = (event) => {
    // Actualizamos el estado customerName con el texto escrito
    setCustomerName(event.target.value)
  }

  // Función que se ejecuta al pulsar el botón "Checkout" para confirmar la compra
  const handleCheckout = (event) => {
    // Evitamos que la página se recargue al enviar el formulario
    event.preventDefault()
    // Eliminamos posibles espacios en blanco sobrantes
    const name = customerName.trim()
    // Si el nombre está vacío, no permitimos finalizar la compra
    if (name === '') {
      return
    }
    // Mostramos el mensaje de agradecimiento personalizado
    setConfirmation(`Thank you for your order, ${name}!`)
    // Vaciamos el carrito
    clearCart()
    // Reseteamos el campo del formulario dejándolo en blanco
    setCustomerName('')
  }

  // Renderizado en pantalla de la página del carrito
  return (
    <div>
      {/* Título de la página */}
      <h2>Cart</h2>

      {/* Si hay un mensaje de confirmación de pedido, lo mostramos en pantalla */}
      {confirmation && <p data-testid="order-confirmation">{confirmation}</p>}

      {/* Condicional: si el carrito está vacío mostramos un aviso; si tiene cosas, mostramos la lista */}
      {cartItems.length === 0 ? (
        <p data-testid="cart-empty">Your cart is empty.</p>
      ) : (
        <>
          {/* Lista de productos en la cesta */}
          <ul className="cart">
            {/* Recorremos cada artículo con map() para pintar su fila */}
            {cartItems.map((item) => (
              <li key={item.id} data-testid={`cart-item-${item.id}`}>
                {/* Nombre del producto */}
                <span>{item.name}</span>
                {/* Precio unitario */}
                <span>${item.price.toFixed(2)}</span>
                {/* Botón para restar 1 a la cantidad */}
                <button
                  data-testid={`decrease-${item.id}`}
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                >
                  -
                </button>
                {/* Cantidad actual del producto */}
                <span data-testid={`quantity-${item.id}`}>{item.quantity}</span>
                {/* Botón para sumar 1 a la cantidad */}
                <button
                  data-testid={`increase-${item.id}`}
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  +
                </button>
                {/* Botón para eliminar este producto de la cesta */}
                <button data-testid={`remove-${item.id}`} onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>

          {/* Total a pagar formateado a 2 decimales */}
          <p>
            Total: <span data-testid="cart-total">${total.toFixed(2)}</span>
          </p>

          {/* Formulario de compra */}
          <form onSubmit={handleCheckout}>
            {/* Campo para ingresar el nombre del comprador */}
            <input
              data-testid="customer-name"
              placeholder="Your name"
              value={customerName}
              onChange={handleNameChange}
            />
            {/* Botón de tipo submit para completar la orden */}
            <button type="submit" data-testid="checkout">
              Checkout
            </button>
          </form>
        </>
      )}
    </div>
  )
}

// Exportamos el componente Cart para usarlo en las rutas
export default Cart
