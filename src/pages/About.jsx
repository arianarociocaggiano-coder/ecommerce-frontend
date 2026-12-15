export default function About() {
  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">CONOCENOS</span>
          <h1>Quiénes somos</h1>
          <p>Educación financiera más simple, práctica y accesible.</p>
        </div>
      </section>
      <section className="container section about-grid">
        <div>
          <h2>Nuestra misión</h2>
          <p>
            En FinariOk creemos que todas las personas merecen entender y
            manejar su dinero de forma consciente, sin importar su experiencia
            previa.
          </p>
          <h2>Nuestros valores</h2>
          <p>🤝 Inclusión · 📚 Aprendizaje continuo · 💡 Innovación.</p>
          <p>
            Trabajamos para acercar herramientas que permitan tomar mejores
            decisiones para el futuro.
          </p>
        </div>
        <img
          src="/images/Inclusion.png"
          alt="Educación e inclusión financiera"
        />
      </section>
    </main>
  )
}
