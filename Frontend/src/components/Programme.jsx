export default function Programme() {
  return (
    <section style={{ padding: '80px 20px', backgroundColor: '#1a1a1a' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '40px' }}>Programme</h2>
        <div style={{ borderLeft: '3px solid var(--color-orange)', paddingLeft: '20px' }}>
          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ color: 'var(--color-orange)' }}>Matin - Conférences</h3>
            <p>09:00 - 12:00 : Keynotes et tables rondes.</p>
          </div>
          <div>
            <h3 style={{ color: 'var(--color-purple)' }}>Après-midi - Ideathon</h3>
            <p>13:00 - 18:00 : Travail en équipe sur les thématiques et pitch final.</p>
          </div>
        </div>
      </div>
    </section>
  )
}