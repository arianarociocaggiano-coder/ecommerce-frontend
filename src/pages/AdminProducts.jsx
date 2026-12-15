import { useCallback, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import ProductTable from '../components/products/ProductTable'
import { api } from '../services/api'
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../services/products.service'
import Loader from '../components/ui/Loader'
import ErrorMessage from '../components/ui/ErrorMessage'
const blank = {
  stock: 50,
  name: '',
  price: '',
  description: '',
  image: '',
  category: '',
}
export default function AdminProducts() {
  const [categories, setCategories] = useState([])
  async function newCategory() {
    const name = window.prompt('Nombre de la categoría')?.trim()
    if (name)
      try {
        const cat = await api.post('/categories', { name })
        setCategories((old) => [...old, cat])
        setValue('category', cat.id)
        setError('')
      } catch (e) {
        setError(e.message)
      }
  }
  const [products, setProducts] = useState([]),
    [selected, setSelected] = useState(null),
    [loading, setLoading] = useState(true),
    [message, setMessage] = useState(''),
    [error, setError] = useState('')
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: blank })
  const refresh = useCallback(async () => {
    setProducts(await getProducts())
    setCategories(await api.get('/categories'))
  }, [])
  useEffect(() => {
    refresh()
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [refresh])
  const edit = (p) => {
    setSelected(p)
    reset({
      name: p.name,
      price: p.price,
      description: p.description,
      image: '',
      stock: p.stock,
      category: p.categoryId,
    })
    document
      .getElementById('product-form')
      ?.scrollIntoView({ behavior: 'smooth' })
  }
  const cancel = () => {
    setSelected(null)
    reset(blank)
  }
  const submit = async (data) => {
    setError('')
    setMessage('')
    try {
      const payload = { ...data, price: Number(data.price) }
      if (selected) await updateProduct(selected.id, payload)
      else await createProduct(payload)
      await refresh()
      setMessage(selected ? 'Producto actualizado.' : 'Producto creado.')
      cancel()
    } catch (e) {
      setError(e.message)
    }
  }
  const remove = async (p) => {
    if (!window.confirm(`¿Eliminar el producto "${p.name}"?`)) return
    setError('')
    setMessage('')
    try {
      await deleteProduct(p.id)
      await refresh()
      if (selected?.id === p.id) cancel()
      setMessage('Producto eliminado.')
    } catch (e) {
      setError(e.message)
    }
  }
  return (
    <main className="container section">
      <div className="section-heading">
        <h1>Administración de productos</h1>
        <p>Creá, editá o eliminá cursos.</p>
      </div>
      <div className="admin-grid">
        <section id="product-form" className="form-card">
          <h2>{selected ? 'Editar producto' : 'Agregar producto'}</h2>
          <form onSubmit={handleSubmit(submit)} noValidate>
            <label>
              Nombre
              <input {...register('name', { required: 'Obligatorio' })} />
              {errors.name && <small>{errors.name.message}</small>}
            </label>
            <label>
              Precio ($ ARS)
              <input
                type="number"
                min="1"
                step="0.01"
                {...register('price', {
                  required: 'Obligatorio',
                  min: { value: 0.01, message: 'Ingresá un precio positivo' },
                })}
              />
              {errors.price && <small>{errors.price.message}</small>}
            </label>
            <label>
              Descripción
              <textarea
                {...register('description', { required: 'Obligatorio' })}
              />
              {errors.description && (
                <small>{errors.description.message}</small>
              )}
            </label>
            <label>
              Cupos disponibles
              <input
                type="number"
                min="0"
                {...register('stock', {
                  required: true,
                  min: 0,
                  validate: (v) => Number.isInteger(Number(v)),
                })}
              />
              {errors.stock && <small>Ingresá un entero positivo o cero</small>}
            </label>
            <label>
              Imagen (hasta 5 MB)
              {selected && (
                <img width="100" src={selected.image} alt="Actual" />
              )}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                {...register('image', {
                  validate: (v) =>
                    !!selected || !!v?.length || 'Adjuntá una imagen',
                })}
              />
              {errors.image && <small>{errors.image.message}</small>}
            </label>
            <label>
              Categoría
              <select
                {...register('category', { required: 'Elegí una categoría' })}
              >
                <option value="">Seleccionar…</option>
                {categories.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.name}
                  </option>
                ))}
              </select>
              {errors.category && <small>{errors.category.message}</small>}
            </label>
            <button
              type="button"
              className="btn btn-outline"
              onClick={newCategory}
            >
              + Nueva categoría
            </button>
            <div className="inline-actions">
              <button className="btn" disabled={isSubmitting}>
                {isSubmitting
                  ? 'Guardando…'
                  : selected
                    ? 'Guardar cambios'
                    : 'Crear producto'}
              </button>
              {selected && (
                <button
                  className="btn btn-outline"
                  type="button"
                  onClick={cancel}
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </section>
        <section>
          <h2>Lista de productos ({products.length})</h2>
          {loading ? <Loader /> : <ErrorMessage message={error} />}
          {message && (
            <p role="status" className="notice success">
              {message}
            </p>
          )}
          <ProductTable products={products} onEdit={edit} onDelete={remove} />
        </section>
      </div>
    </main>
  )
}
