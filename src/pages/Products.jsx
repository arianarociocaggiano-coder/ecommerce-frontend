import { useEffect, useState } from 'react'
import ProductCard from '../components/ui/ProductCard'
import Loader from '../components/ui/Loader'
import ErrorMessage from '../components/ui/ErrorMessage'
import { getProducts, getCategories } from '../services/products.service'
export default function Products() {
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([]),
    [category, setCategory] = useState('Todas'),
    [search, setSearch] = useState(''),
    [loading, setLoading] = useState(true),
    [error, setError] = useState('')
  useEffect(() => {
    let ok = true
    Promise.all([getProducts(), getCategories()])
      .then(([x, c]) => {
        if (ok) {
          setProducts(x)
          setCategories(c.map((i) => i.name))
        }
      })
      .catch((e) => ok && setError(e.message))
      .finally(() => ok && setLoading(false))
    return () => {
      ok = false
    }
  }, [])
  const filtered = products.filter(
    (p) =>
      (category === 'Todas' || p.category === category) &&
      p.name.toLowerCase().includes(search.toLowerCase()),
  )
  return (
    <main className="container section">
      <div className="section-heading">
        <span className="eyebrow">NUESTRO CATÁLOGO</span>
        <h1>Cursos de educación financiera</h1>
        <p>Conocé nuestros programas y encontrá el más adecuado para vos.</p>
      </div>
      <div className="filters">
        <label>
          Buscar cursos{' '}
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Escribí un nombre…"
          />
        </label>
        <label>
          Categoría{' '}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {['Todas', ...categories].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      </div>
      {loading ? <Loader /> : <ErrorMessage message={error} />}
      <div className="product-grid">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      {!loading && !error && !filtered.length && (
        <p className="notice">No se encontraron cursos.</p>
      )}
    </main>
  )
}
