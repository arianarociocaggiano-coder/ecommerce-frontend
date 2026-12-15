import { useState } from 'react'
export default function Contact() {
  const [sent, setSent] = useState(false)
  return (
    <main className="container section narrow">
      <div className="section-heading">
        <h1>Contáctanos</h1>
        <p>¿Tenés alguna pregunta sobre nuestros cursos? Escribinos.</p>
      </div>
      <form
        className="form-card"
        onSubmit={(e) => {
          e.preventDefault()
          setSent(true)
        }}
      >
        <label>
          Nombre
          <input required />
        </label>
        <label>
          Email
          <input type="email" required />
        </label>
        <label>
          Mensaje
          <textarea required rows="5" />
        </label>
        <button className="btn">Enviar consulta</button>
        {sent && (
          <p className="notice success">
            Mensaje de demostración recibido. No se envió un correo real.
          </p>
        )}
      </form>
    </main>
  )
}
