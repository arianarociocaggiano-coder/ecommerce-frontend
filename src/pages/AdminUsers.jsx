import { useCallback, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { provinces } from '../data/seed'
import {
  createUser,
  deleteUser,
  getUsers,
  updateUser,
} from '../services/users.service'
import Loader from '../components/ui/Loader'
import ErrorMessage from '../components/ui/ErrorMessage'
const blank = {
  role: 'client',
  avatar: '',
  name: '',
  email: '',
  password: '',
  birthDate: '',
  province: '',
}
export default function AdminUsers() {
  const [users, setUsers] = useState([]),
    [selected, setSelected] = useState(null),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(''),
    [message, setMessage] = useState('')
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: blank })
  const refresh = useCallback(async () => setUsers(await getUsers()), [])
  useEffect(() => {
    refresh()
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [refresh])
  const edit = (u) => {
    setSelected(u)
    reset({
      ...u,
      birthDate: u.birthDate?.slice(0, 10) || '',
      avatar: '',
      password: '',
    })
    document.getElementById('user-form')?.scrollIntoView({ behavior: 'smooth' })
  }
  const cancel = () => {
    setSelected(null)
    reset(blank)
  }
  const submit = async (values) => {
    setError('')
    setMessage('')
    try {
      const payload = { ...values }
      if (selected && !payload.password) delete payload.password
      if (selected) await updateUser(selected.id, payload)
      else await createUser(payload)
      await refresh()
      cancel()
      setMessage(selected ? 'Usuario actualizado.' : 'Usuario creado.')
    } catch (e) {
      setError(e.message)
    }
  }
  const remove = async (u) => {
    if (!window.confirm(`¿Eliminar a ${u.name}?`)) return
    setError('')
    setMessage('')
    try {
      await deleteUser(u.id)
      await refresh()
      if (selected?.id === u.id) cancel()
      setMessage('Usuario eliminado.')
    } catch (e) {
      setError(e.message)
    }
  }
  return (
    <main className="container section">
      <div className="section-heading">
        <h1>Administración de usuarios</h1>
        <p>Administrá perfiles y permisos.</p>
      </div>
      <div className="admin-grid">
        <section id="user-form" className="form-card">
          <h2>{selected ? 'Editar usuario' : 'Crear usuario'}</h2>
          <form onSubmit={handleSubmit(submit)} noValidate>
            <label>
              Nombre
              <input {...register('name', { required: 'Obligatorio' })} />
              {errors.name && <small>{errors.name.message}</small>}
            </label>
            <label>
              Email
              <input
                type="email"
                {...register('email', {
                  required: 'Obligatorio',
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Email inválido',
                  },
                })}
              />
              {errors.email && <small>{errors.email.message}</small>}
            </label>
            <label>
              Contraseña {selected ? '(dejar vacía para conservar)' : ''}
              <input
                type="password"
                autoComplete="new-password"
                {...register('password', {
                  validate: (v) =>
                    (selected && !v) || v?.length >= 6 || 'Mínimo 6 caracteres',
                })}
              />
              {errors.password && <small>{errors.password.message}</small>}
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
              Rol
              <select {...register('role')}>
                <option value="client">Cliente</option>
                <option value="admin">Administrador</option>
              </select>
            </label>
            <label>
              Fecha de nacimiento
              <input
                type="date"
                max={new Date().toISOString().split('T')[0]}
                {...register('birthDate', { required: 'Obligatorio' })}
              />
              {errors.birthDate && <small>{errors.birthDate.message}</small>}
            </label>
            <label>
              Provincia
              <select {...register('province', { required: 'Obligatorio' })}>
                <option value="">Seleccionar…</option>
                {provinces.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
              {errors.province && <small>{errors.province.message}</small>}
            </label>
            <div className="inline-actions">
              <button className="btn" disabled={isSubmitting}>
                {isSubmitting
                  ? 'Guardando…'
                  : selected
                    ? 'Guardar cambios'
                    : 'Crear usuario'}
              </button>
              {selected && (
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={cancel}
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </section>
        <section>
          <h2>Usuarios registrados ({users.length})</h2>
          {loading ? <Loader /> : <ErrorMessage message={error} />}
          {message && (
            <p role="status" className="notice success">
              {message}
            </p>
          )}
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Rol</th>
                  <th>Email</th>
                  <th>Provincia</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td>{u.name}</td>
                    <td>{u.role}</td>
                    <td>{u.email}</td>
                    <td>{u.province}</td>
                    <td className="inline-actions">
                      <button
                        className="btn btn-small btn-outline"
                        onClick={() => edit(u)}
                      >
                        Editar
                      </button>
                      <button
                        className="btn btn-small btn-danger"
                        onClick={() => remove(u)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!users.length && !loading && (
              <p className="notice">Todavía no hay usuarios registrados.</p>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}
