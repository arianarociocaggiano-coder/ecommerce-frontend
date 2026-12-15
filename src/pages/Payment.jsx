import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { api } from '../services/api'
import { useAuth } from '../context/AuthContext'
export default function Payment({ result }) {
  const [params] = useSearchParams()
  const { user } = useAuth()
  const id =
    params.get('external_reference') || localStorage.getItem('lastOrder')
  const [state, setState] = useState('')
  useEffect(() => {
    if (!id || !user) return
    let active = true,
      timer,
      tries = 0
    async function read() {
      try {
        const orders = await api.get('/orders')
        if (!active) return
        const current = orders.find((x) => x.id === id)?.status
        setState(current || '')
        if (current === 'pending' && tries++ < 6) timer = setTimeout(read, 3000)
      } catch {
        if (active) setState('')
      }
    }
    read()
    return () => {
      active = false
      clearTimeout(timer)
    }
  }, [id, user])
  const title =
    {
      approved: 'Pago aprobado',
      review: 'Pago recibido · cupo en revisión',
      rejected: 'Pago rechazado',
    }[state] ||
    {
      success: 'Esperando confirmación del pago',
      failure: 'Pago rechazado o cancelado',
      pending: 'Pago pendiente de acreditación',
    }[result]
  return (
    <main className="container section narrow center">
      <span className="eyebrow">MERCADO PAGO</span>
      <h1>{title}</h1>
      {id && <p>Orden {id}</p>}
      {state === 'review' && (
        <p>Contactanos para resolver la disponibilidad de tu curso.</p>
      )}
      {!user && <Link to="/login">Iniciá sesión para consultar tu orden</Link>}
      <p>
        <Link className="btn" to="/products">
          Volver a cursos
        </Link>
      </p>
    </main>
  )
}
