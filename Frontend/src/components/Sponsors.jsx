export default function Sponsors() {
  return (
    <section style={{ padding: '80px 20px', textAlign: 'center' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '40px' }}>Nos Partenaires & Intervenants</h2>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap', opacity: 0.7 }}>
        {/* Remplace ces divs par des <img src="/sponsors/logo.png" /> */}
        <div style={{ width: '120px', height: '60px', backgroundColor: '#333', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Sponsor 1</div>
        <div style={{ width: '120px', height: '60px', backgroundColor: '#333', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Sponsor 2</div>
        <div style={{ width: '120px', height: '60px', backgroundColor: '#333', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Sponsor 3</div>
      </div>
    </section>
  )
}