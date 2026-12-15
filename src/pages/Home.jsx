import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProducts } from '../services/products.service'
import ProductCard from '../components/ui/ProductCard'
import Loader from '../components/ui/Loader'
import ErrorMessage from '../components/ui/ErrorMessage'
export default function Home() {
  const [products, setProducts] = useState([]),
    [loading, setLoading] = useState(true),
    [error, setError] = useState('')
  useEffect(() => {
    let active = true
    getProducts()
      .then((data) => {
        if (active) setProducts(data)
      })
      .catch((e) => {
        if (active) setError(e.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])
  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <span className="eyebrow">APRENDÉ HOY · CRECÉ MAÑANA</span>
          <h1>Bienvenido a FinariOk</h1>
          <p>
            La financiera que te enseña. Aprendé economía saludable, finanzas
            domésticas y mantené tus cuentas siempre en estado OK.
          </p>
          <Link className="btn" to="/products">
            Explorar cursos →
          </Link>
        </div>
      </section>
      <section className="container section">
        <div className="section-heading">
          <span className="eyebrow">NUESTRA MISIÓN</span>
          <h2>Las finanzas son para todos</h2>
          <p>
            Creemos que la educación financiera debe ser accesible. Aprendé a tu
            ritmo, desde cero o profundizando tus conocimientos.
          </p>
        </div>
      </section>
      <section className="container section">
        <div className="section-heading">
          <span className="eyebrow">APRENDÉ CON NOSOTROS</span>
          <h2>Productos destacados</h2>
          <p>Elegí un curso y empezá a construir tu futuro financiero.</p>
        </div>
        {loading ? <Loader /> : <ErrorMessage message={error} />}
        <div className="product-grid">
          {products.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <div className="center">
          <Link className="btn btn-outline" to="/products">
            Ver todos los cursos
          </Link>
        </div>
      </section>
      <section className="benefits">
        <div className="container benefit-grid">
          <div>
            <span>⏱️</span>
            <h3>A tu ritmo</h3>
            <p>Aprendé en el momento que mejor te quede.</p>
          </div>
          <div>
            <span>📲</span>
            <h3>Desde donde quieras</h3>
            <p>Contenidos pensados para acompañarte.</p>
          </div>
          <div>
            <span>💡</span>
            <h3>Conocimiento práctico</h3>
            <p>Herramientas para tus decisiones cotidianas.</p>
          </div>
        </div>
      </section>
    </>
  )
}
