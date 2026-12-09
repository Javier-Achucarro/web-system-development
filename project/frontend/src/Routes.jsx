// Rutas de la aplicación (client-side routing)
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import EditBook from './pages/EditBook'
import NotFound from './pages/NotFound'

const routes = [
  {
    path: '/',
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      // Públicas
      { index: true, element: <Home /> },
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
      // Protegidas: solo con sesión iniciada
      { path: 'books', element: <ProtectedRoute><Dashboard /></ProtectedRoute> },
      { path: 'books/:id/edit', element: <ProtectedRoute><EditBook /></ProtectedRoute> },
    ],
  },
]

export default routes
