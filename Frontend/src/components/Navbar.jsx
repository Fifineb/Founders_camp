
export default function Navbar() {
  return (
    <nav
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '15px 40px',
        backgroundColor: '#151515'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <img
          src="/LOGO%20COMPLET%20ORN%20PNG.png"
          alt="Logo Founders Camp"
          style={{
            width: '65px',
            height: '65px',
            objectFit: 'contain'
          }}
        />

        <span
          style={{
            fontFamily: 'var(--font-hero)',
            fontSize: '1.2rem',
            color: '#f7f7f7',
            fontWeight: 'bold'
          }}
        >
          FOUNDERS CAMP
        </span>
      </div>

      <a href="#inscription" style={{ textDecoration: 'none' }}>
        <button
          style={{
            backgroundColor: '#ff5001',
            color: '#f7f7f7',
            padding: '10px 24px',
            border: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          S'inscrire
        </button>
      </a>
    </nav>
  )
}
