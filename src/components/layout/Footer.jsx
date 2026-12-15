import { Link } from 'react-router-dom'
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-flex">
        <div>
          <strong>FinariOk</strong>
          <p>Educación financiera para todos.</p>
        </div>
        <div>
          <Link to="/about">Nosotros</Link>
          <Link to="/contact">Contacto</Link>
          <Link to="/products">Cursos</Link>
        </div>
      </div>
      <small>© {new Date().getFullYear()} FinariOk · Proyecto educativo</small>
    </footer>
  )
}
