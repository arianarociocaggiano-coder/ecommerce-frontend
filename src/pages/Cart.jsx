import { Link, useNavigate } from 'react-router-dom'
import { useOrder } from '../context/OrderContext'
import { money } from '../data/seed'
import { useAuth } from '../context/AuthContext'
import { useState } from 'react'
export default function Cart() {
  const { user } = useAuth()
  const [error, setError] = useState('')
  const {
      order: items,
      setQuantity,
      remove,
      total,
      clearCart: clear,
      busy,
      createOrder,
    } = useOrder(),
    navigate = useNavigate()
  return (
    <main className="container section">
      <h1>Tu carrito</h1>
      {!items.length ? (
        <div className="empty-state">
          <h2>Tu carrito está vacío</h2>
          <p>Sumá un curso para comenzar.</p>
          <Link className="btn" to="/products">
            Explorar cursos
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {items.map((p) => (
              <article key={p.id} className="cart-item">
                <img
                  src={p.image}
                  alt=""
                  onError={(e) =>
                    (e.currentTarget.src = '/images/productos-destacados.png')
                  }
                />
                <div className="cart-description">
                  <Link to={`/products/${p.id}`}>
                    <strong>{p.name}</strong>
                  </Link>
                  <p>{money(p.price)} por unidad</p>
                </div>
                <label>
                  Cantidad{' '}
                  <input
                    className="qty"
                    type="number"
                    min="1"
                    max={Math.min(99, p.stock)}
                    disabled={busy}
                    value={p.quantity}
                    onChange={(e) =>
                      setQuantity(
                        p.id,
                        Math.max(1, Number(e.target.value) || 1),
                      )
                    }
                  />
                </label>
                <strong>{money(p.price * p.quantity)}</strong>
                <button
                  disabled={busy}
                  className="btn btn-danger btn-small"
                  onClick={() => remove(p.id)}
                >
                  Quitar
                </button>
              </article>
            ))}
          </div>
          <div className="cart-summary">
            {error && <p role="alert">{error}</p>}
            <h2>Total: {money(total)}</h2>
            <p>
              {' '}
              {user
                ? 'Vas a continuar en Mercado Pago.'
                : 'Iniciá sesión para pagar. Tus cursos quedan guardados.'}
            </p>
            <div className="inline-actions">
              <button
                disabled={busy}
                className="btn btn-outline"
                onClick={() => {
                  if (window.confirm('¿Vaciar todo el carrito?')) clear()
                }}
              >
                Vaciar carrito
              </button>
              <button
                disabled={busy}
                className="btn"
                onClick={async () => {
                  if (!user)
                    return navigate('/login', { state: { from: '/cart' } })
                  setError('')
                  try {
                    await createOrder()
                  } catch (e) {
                    setError(e.message)
                  }
                }}
              >
                {busy ? 'Preparando pago…' : 'Finalizar compra'}
              </button>
            </div>
          </div>
        </>
      )}
    </main>
  )
}
