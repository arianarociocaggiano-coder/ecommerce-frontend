import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useAuth } from '../context/AuthContext'
import { useNavigate, useLocation } from 'react-router-dom'
export default function Login() {
  const { login } = useAuth(),
    navigate = useNavigate(),
    location = useLocation()
  const [error, setError] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm()
  async function submit(data) {
    try {
      await login(data)
      navigate(location.state?.from === '/cart' ? '/cart' : '/', {
        replace: true,
      })
    } catch (e) {
      setError(e.message)
    }
  }
  return (
    <main className="container section narrow">
      <div className="section-heading">
        <h1>Iniciar sesión</h1>
      </div>
      <form className="form-card" onSubmit={handleSubmit(submit)}>
        <label>
          Email
          <input
            type="email"
            {...register('email', {
              required: 'Email obligatorio',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Email inválido',
              },
            })}
          />
          {errors.email && <small>{errors.email.message}</small>}
        </label>
        <label>
          Contraseña
          <input
            type="password"
            {...register('password', { required: 'Contraseña obligatoria' })}
          />
          {errors.password && <small>{errors.password.message}</small>}
        </label>
        <button disabled={isSubmitting} className="btn">
          Ingresar
        </button>
        {error && <p role="alert">{error}</p>}
      </form>
    </main>
  )
}
