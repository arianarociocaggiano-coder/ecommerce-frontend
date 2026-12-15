import { Link } from 'react-router-dom'
import { useOrder } from '../../context/OrderContext'
import { money } from '../../data/seed'
export default function ProductCard({ product }) {
  const { addItemToCart, order, busy } = useOrder()
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = '/images/productos-destacados.png'
          }}
        />
      </Link>
      <div className="product-info">
        <span className="tag">{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <strong className="price">{money(product.price)}</strong>
        <div className="card-actions">
          <Link className="btn btn-outline" to={`/products/${product.id}`}>
            Ver más
          </Link>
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
          </button>
        </div>
      </div>
    </article>
  )
}
