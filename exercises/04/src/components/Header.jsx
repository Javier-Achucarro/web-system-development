// Importamos useContext: un hook de React para leer datos globales (el carrito) desde cualquier archivo
import { useContext } from 'react'
// Importamos Link: la versión de React de los enlaces <a> para cambiar de página al instante
import { Link } from 'react-router-dom'
// Importamos el contexto del carrito para acceder a los artículos comprados
import { CartContext } from '../context/CartContext'

// Componente Header: representa la barra superior fija de la tienda
const Header = () => {
  // Extraemos la lista de productos del carrito (cartItems) gracias al contexto global
  const { cartItems } = useContext(CartContext)

  // Creamos un contador que empieza en 0 para sumar todas las unidades
  let totalUnits = 0
  // Recorremos la lista de productos que el usuario tiene en el carrito
  for (let i = 0; i < cartItems.length; i++) {
    // Sumamos la cantidad de cada producto (por ejemplo: 2 camisetas + 1 pantalón = 3)
    totalUnits = totalUnits + cartItems[i].quantity
  }

  // Devolvemos lo que se verá en pantalla (JSX)
  return (
    <header>
      {/* Nombre de la tienda */}
      <h1>Mini Shop</h1>
      {/* Barra de enlaces de navegación */}
      <nav>
        {/* Enlace a la página principal */}
        <Link to="/" data-testid="nav-home">Home</Link>
        {/* Enlace al carrito mostrando el número total de unidades calculadas */}
        <Link to="/cart" data-testid="nav-cart">
          Cart (<span data-testid="cart-count">{totalUnits}</span>)
        </Link>
      </nav>
    </header>
  )
}

// Exportamos Header para que otros componentes puedan mostrar la barra superior
export default Header
