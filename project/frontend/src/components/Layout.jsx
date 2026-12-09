// Plantilla común: cabecera + página actual + pie
import { Outlet } from 'react-router-dom'
import Header from './Header'

const Layout = () => {
  return (
    <div className="app">
      <Header />
      <main className="content">
        {/* Aquí React Router pinta la página de la URL actual */}
        <Outlet />
      </main>
      <footer className="footer">
        Mi Biblioteca · Web System Development · Universidad Loyola
      </footer>
    </div>
  )
}

export default Layout
