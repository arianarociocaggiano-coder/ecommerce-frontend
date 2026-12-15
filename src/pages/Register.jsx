import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { createUser } from '../services/users.service'
import { provinces } from '../data/seed'
import ErrorMessage from '../components/ui/ErrorMessage'
export default function Register() {
  const [status, setStatus] = useState(''),
    [error, setError] = useState('')
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm()
  const submit = async (data) => {
    setError('')
    setStatus('')
    try {
      const { confirmPassword, ...user } = data
      await createUser(user)
      setStatus('¡Usuario registrado correctamente!')
      reset()
    } catch (e) {
      setError(e.message)
    }
  }
  return (
    <main className="container section narrow">
      <div className="section-heading">
        <h1>Crear cuenta</h1>
        <p>Completá tus datos para registrarte en FinariOk.</p>
      </div>
      <form className="form-card" onSubmit={handleSubmit(submit)} noValidate>
        <label>
          Nombre y apellido
          <input
            {...register('name', { required: 'El nombre es obligatorio' })}
          />
          {errors.name && <small>{errors.name.message}</small>}
        </label>
        <label>
          Email
          <input
            type="email"
            {...register('email', {
              required: 'El email es obligatorio',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Ingresá un email válido',
              },
            })}
          />
          {errors.email && <small>{errors.email.message}</small>}
        </label>
        <label>
          Contraseña
          <input
            type="password"
            autoComplete="new-password"
            {...register('password', {
              required: 'La contraseña es obligatoria',
              minLength: { value: 6, message: 'Mínimo 6 caracteres' },
            })}
          />
          {errors.password && <small>{errors.password.message}</small>}
        </label>
        <label>
          Repetir contraseña
          <input
            type="password"
            autoComplete="new-password"
            {...register('confirmPassword', {
              required: 'Repetí la contraseña',
              validate: (v) =>
                v === watch('password') || 'Las contraseñas no coinciden',
            })}
          />
          {errors.confirmPassword && (
            <small>{errors.confirmPassword.message}</small>
          )}
        </label>
        <label>
          Avatar opcional
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            {...register('avatar')}
          />
        </label>
        <label>
          Fecha de nacimiento
          <input
            type="date"
            max={new Date().toISOString().split('T')[0]}
            {...register('birthDate', { required: 'La fecha es obligatoria' })}
          />
          {errors.birthDate && <small>{errors.birthDate.message}</small>}
        </label>
        <label>
          Provincia
          <select
            defaultValue=""
            {...register('province', { required: 'Elegí una provincia' })}
          >
            <option value="">Seleccionar…</option>
            {provinces.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          {errors.province && <small>{errors.province.message}</small>}
        </label>
        <button className="btn" disabled={isSubmitting}>
          {isSubmitting ? 'Registrando…' : 'Registrarme'}
        </button>
        {status && (
          <p role="status" className="notice success">
            {status}
          </p>
        )}
        <ErrorMessage message={error} />
      </form>
    </main>
  )
}
