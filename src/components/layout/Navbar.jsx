import { Link, NavLink } from 'react-router-dom'
import { useOrder } from '../../context/OrderContext'
import { useAuth } from '../../context/AuthContext'
export default function Navbar() {
  const { user, logout } = useAuth()
  const { count, clearCart, busy } = useOrder()
  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Navegación principal">
        <Link className="brand" to="/">
          <img src="/images/Logo.png" alt="" />
          Finari<span>Ok</span>
        </Link>
        <div className="nav-links">
          <NavLink to="/">Inicio</NavLink>
          <NavLink to="/products">Cursos</NavLink>
          <NavLink to="/about">Quiénes somos</NavLink>
          <NavLink to="/contact">Contacto</NavLink>
          {user?.role === 'admin' && (
            <>
              <NavLink to="/admin/products">Admin Productos</NavLink>
              <NavLink to="/admin/users">Admin Usuarios</NavLink>
            </>
          )}
          {user ? (
            <>
              <span className="profile">
                <img src={user.avatar || '/images/Avatar.png'} alt="" />
                {user.name}
              </span>
              <button
                className="btn btn-small btn-outline"
                disabled={busy}
                onClick={() => {
                  clearCart()
                  localStorage.removeItem('lastOrder')
                  logout()
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/register">Registro</NavLink>
              <NavLink to="/login">Login</NavLink>
            </>
          )}
          <NavLink className="cart-link" to="/cart">
            🛒 Carrito <b>{count}</b>
          </NavLink>
        </div>
      </nav>
    </header>
  )
}
