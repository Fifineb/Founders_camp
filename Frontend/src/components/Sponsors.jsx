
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
          gap: '80px',
          flexWrap: 'wrap'
        }}
      >
        {/* Partenaire IMKAN */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <a
            href="https://imkan.tech/fr/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: '#00d5e8',
              fontSize: '1.2rem',
              fontWeight: 'bold',
              marginBottom: '15px',
              textDecoration: 'none'
            }}
          >
            IMKAN
          </a>

          <img
            src="/imka.png"
            alt="Logo IMKAN"
            style={{
              width: '260px',
              height: '220px',
              objectFit: 'contain'
            }}
          />
        </div>

        {/* Partenaire TIGZAA */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <a
            href="https://tigza.ai/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: '#00d5e8',
              fontSize: '1.2rem',
              fontWeight: 'bold',
              marginBottom: '15px',
              textDecoration: 'none'
            }}
          >
            TIGZAA
          </a>

          <img
            src="/tigzaa.png"
            alt="Logo Tigzaa"
            style={{
              width: '260px',
              height: '220px',
              objectFit: 'contain'
            }}
          />
        </div>
      </div>
    </section>
  )
}
