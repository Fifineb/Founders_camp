export default function CallToAction() {
  return (
    <section style={{ padding: '60px 20px', backgroundColor: 'var(--color-purple)', textAlign: 'center' }}>
      <h2 style={{ fontFamily: 'var(--font-hero)', fontSize: '2.5rem', marginBottom: '20px' }}>Prêt à construire le futur ?</h2>
      <p style={{ marginBottom: '30px', fontSize: '1.2rem' }}>Les places sont limitées. Date limite d'inscription : [Date]</p>
      <a href="#inscription">
        <button style={{ backgroundColor: 'var(--color-light)', color: 'var(--color-dark)', padding: '16px 40px', fontSize: '1.2rem' }}>
          S'INSCRIRE MAINTENANT
        </button>
      </a>
    </section>
  )
}