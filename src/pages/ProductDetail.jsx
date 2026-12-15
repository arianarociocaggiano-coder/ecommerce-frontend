import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProductById } from '../services/products.service'
import { useOrder } from '../context/OrderContext'
import { money } from '../data/seed'
import Loader from '../components/ui/Loader'
import ErrorMessage from '../components/ui/ErrorMessage'
export default function ProductDetail() {
  const { id } = useParams(),
    { addItemToCart, order, busy } = useOrder()
  const [product, setProduct] = useState(null),
    [loading, setLoading] = useState(true),
    [error, setError] = useState('')
  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    getProductById(id)
      .then((x) => active && setProduct(x))
      .catch((e) => active && setError(e.message))
      .finally(() => active && setLoading(false))
    return () => {
      active = false
    }
  }, [id])
  return (
    <main className="container section">
      <Link to="/products">← Volver a cursos</Link>
      {loading ? <Loader /> : <ErrorMessage message={error} />}
      {product && !loading && (
        <div className="detail">
          <img
            src={product.image}
            alt={product.name}
            onError={(e) =>
              (e.currentTarget.src = '/images/productos-destacados.png')
            }
          />
          <div>
            <span className="tag">{product.category}</span>
            <h1>{product.name}</h1>
            <p className="lead">{product.description}</p>
            <p>
              Aprendé a tu ritmo con contenido orientado a mejorar tu relación
              con las finanzas.
            </p>
            <strong className="price">{money(product.price)}</strong>
            <div>
              <button
                className="btn"
                disabled={
                  busy ||
                  !product.stock ||
                  order.some(
                    (i) =>
                      i.id === product.id &&
                      i.quantity >= Math.min(product.stock, 99),
                  )
                }
                onClick={() => addItemToCart(product)}
              >
                {!product.stock ? 'Sin cupos' : 'Agregar al carrito'}
              </button>{' '}
              <Link className="btn btn-outline" to="/cart">
                Ver carrito
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
