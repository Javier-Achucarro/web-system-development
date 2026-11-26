// Importamos Layout: la plantilla general que contiene la cabecera fija
import Layout from './components/Layout'
// Importamos Catalog: la página principal donde se ven todos los productos
import Catalog from './pages/Catalog'
// Importamos ProductDetail: la página para ver la información de un solo producto
import ProductDetail from './pages/ProductDetail'
// Importamos Cart: la página de la cesta de la compra
import Cart from './pages/Cart'
// Importamos NotFound: la pantalla de error si alguien escribe una ruta inexistente
import NotFound from './pages/NotFound'

// Definimos el listado de páginas y URLs de nuestra aplicación
const routes = [
  {
    // Ruta raíz de la web
    path: '/',
    // Elemento base que envuelve a todas las páginas (la cabecera y el hueco para el contenido)
    element: <Layout />,
    // Página que se muestra si ocurre un error o la ruta no existe (error 404)
    errorElement: <NotFound />,
    // Lista de páginas secundarias que se cargan dentro del Layout:
    children: [
      // index: true indica que esta es la pantalla inicial por defecto (el Catálogo)
      { index: true, element: <Catalog /> },
      // Ruta dinámica: ":id" representa el número o identificador del producto seleccionado
      { path: 'products/:id', element: <ProductDetail /> },
      // Ruta para acceder al carrito de la compra (/cart)
      { path: 'cart', element: <Cart /> },
    ],
  },
]

// Exportamos las rutas para usarlas en main.jsx
export default routes
