// Importamos useContext para poder interactuar con el carrito global
import { useContext } from 'react'
// Importamos Link para navegación y useParams para leer el parámetro :id de la URL actual
import { Link, useParams } from 'react-router-dom'
// Importamos la base de datos de productos
import products from '../data/products'
// Importamos el contexto del carrito
import { CartContext } from '../context/CartContext'

// Componente ProductDetail: muestra la información detallada de un solo producto
const ProductDetail = () => {
  // Extraemos el id que viene en la URL (por ejemplo, si la URL es /products/3, id será "3")
  const { id } = useParams()
  // Obtenemos la función para añadir productos al carrito desde el contexto global
  const { addToCart } = useContext(CartContext)

  // Buscamos en el array de productos el que tiene el mismo id que la URL
  const product = products.find((p) => p.id === id)

  // Caso de error: si no existe ningún producto con ese id (ej. /products/999)
  if (!product) {
    return (
      <div>
        <p data-testid="product-not-found">Product not found.</p>
        {/* Enlace para que el usuario pueda volver al catálogo */}
        <Link to="/">Back to the catalog</Link>
      </div>
    )
  }

  // Si el producto existe, devolvemos la vista con sus datos
  return (
    <div>
      {/* Nombre del producto */}
      <h2 data-testid="product-name">{product.name}</h2>
      {/* Precio con formato de 2 decimales */}
      <p data-testid="product-price">${product.price.toFixed(2)}</p>
      {/* Descripción del producto */}
      <p data-testid="product-description">{product.description}</p>
      {/* Botón que al pulsar añade este producto en concreto al carrito */}
      <button data-testid="add-to-cart" onClick={() => addToCart(product)}>
        Add to Cart
      </button>
      {/* Enlace para volver cómodamente al catálogo */}
      <p>
        <Link to="/">Back to the catalog</Link>
      </p>
    </div>
  )
}

// Exportamos el componente para las rutas
export default ProductDetail
