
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
          src="/public/LOGO COMPLET ORN PNG.png"
          alt="Logo Founders Camp"
          onError={(e) => {
            console.error("Impossible de charger le logo :", e.target.src)
          }}
          style={{
            width: '75px',
            height: '75px',
            objectFit: 'contain',
            display: 'block'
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
