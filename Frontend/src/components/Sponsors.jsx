
export default function Sponsors() {
  return (
    <section
      style={{
        padding: '80px 20px',
        textAlign: 'center',
        backgroundColor: '#151515',
        color: '#f7f7f7'
      }}
    >
      <h2 style={{ fontSize: '2rem', marginBottom: '40px' }}>
        Nos Partenaires & Intervenants
      </h2>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '60px',
          flexWrap: 'wrap'
        }}
      >
        <img
          src="/imka.png"
          alt="Logo IMKA"
          style={{
            width: '180px',
            height: '120px',
            objectFit: 'contain'
          }}
        />

        <img
          src="/tigzaa.png"
          alt="Logo Tigzaa"
          style={{
            width: '180px',
            height: '120px',
            objectFit: 'contain'
          }}
        />
      </div>
    </section>
  )
}
