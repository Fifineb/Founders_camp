export default function Navbar() {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 40px', backgroundColor: 'var(--color-dark)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {/* Mets ton logo ici plus tard */}
        <span style={{ fontFamily: 'var(--font-hero)', fontSize: '1.2rem', color: 'var(--color-light)' }}>FOUNDERS CAMP</span>
      </div>
      <a href="#inscription">
        <button style={{ backgroundColor: 'var(--color-orange)', color: 'white', padding: '10px 24px' }}>
          S'inscrire
        </button>
      </a>
    </nav>
  )
}