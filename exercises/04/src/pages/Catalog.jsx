// Importamos useState (para el buscador) y useContext (para usar funciones del carrito)
import { useState, useContext } from 'react'
// Importamos Link de react-router-dom para navegar a la página de detalle sin recargar
import { Link } from 'react-router-dom'
// Importamos la lista de productos disponibles desde products.js
import products from '../data/products'
// Importamos el contexto del carrito para poder guardar productos en él
import { CartContext } from '../context/CartContext'

// Componente Catalog: muestra el catálogo completo de productos y el buscador
const Catalog = () => {
  // Estado local 'search': guarda el texto que el usuario escribe en la barra de búsqueda
  const [search, setSearch] = useState('')
  // Obtenemos la función addToCart que viene de CartContext
  const { addToCart } = useContext(CartContext)

  // Función que se activa cada vez que el usuario teclea en el buscador
  const handleSearchChange = (event) => {
    // Guarda en el estado 'search' lo que el usuario acaba de escribir
    setSearch(event.target.value)
  }

  // Filtramos los productos según lo que el usuario haya escrito en el buscador
  const productsToShow = products.filter((product) =>
    // Compara el nombre del producto en minúsculas con el texto de búsqueda en minúsculas
    product.name.toLowerCase().includes(search.toLowerCase())
  )

  // Estructura visual JSX que se pinta en la pantalla
  return (
    <div>
      {/* Título de la sección */}
      <h2>Catalog</h2>

      {/* Input de búsqueda: cuando el usuario escribe, llama a handleSearchChange */}
      <input
        data-testid="search"
        placeholder="Search products..."
        value={search}
        onChange={handleSearchChange}
      />

      {/* Renderizado condicional: si no hay productos que coincidan, muestra este mensaje */}
      {productsToShow.length === 0 && (
        <p data-testid="no-results">No products found.</p>
      )}

      {/* Lista que contendrá las tarjetas de los productos */}
      <ul className="products">
        {/* Recorremos los productos filtrados con map() para generar un <li> para cada uno */}
        {productsToShow.map((product) => (
          // key={product.id} es obligatoria en React para que distinga cada elemento
          <li key={product.id} data-testid={`product-${product.id}`}>
            {/* Enlace al detalle del producto: por ejemplo /products/1 */}
            <Link to={`/products/${product.id}`} data-testid={`product-link-${product.id}`}>
              {product.name}
            </Link>
            {/* Precio del producto formateado a 2 decimales (.toFixed(2)) */}
            <span data-testid={`price-${product.id}`}>${product.price.toFixed(2)}</span>
            {/* Botón que al hacer clic llama a addToCart pasándole este producto */}
            <button data-testid={`add-${product.id}`} onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

// Exportamos el Catálogo para usarlo en las rutas
export default Catalog
