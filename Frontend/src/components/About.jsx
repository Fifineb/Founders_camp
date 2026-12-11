export default function About() {
  return (
    <section style={{ padding: '80px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '40px' }}>L'essentiel en un coup d'œil</h2>
      
    
      {/* Cartes Infos */}
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '60px' }}>
        <div style={{ backgroundColor: '#1a1a1a', padding: '20px', borderRadius: 'var(--radius)', flex: '1 1 200px', textAlign: 'center', borderTop: '4px solid var(--color-orange)' }}>
          <h3>Date</h3>
          <p>Pendant 3 jours du : 15 Décembre jusqu'à 17 Décembre</p>
        </div>
        <div style={{ backgroundColor: '#1a1a1a', padding: '20px', borderRadius: 'var(--radius)', flex: '1 1 200px', textAlign: 'center', borderTop: '4px solid var(--color-purple)' }}>
          <h3>Lieu</h3>
          <p>USTHB, Alger</p>
        </div>
        <div style={{ backgroundColor: '#1a1a1a', padding: '20px', borderRadius: 'var(--radius)', flex: '1 1 200px', textAlign: 'center', borderTop: '4px solid var(--color-blue)' }}>
          <h3>Format</h3>
          <p>Ideathon Interne</p>
        </div>
      </div>
    </section>
  )
}