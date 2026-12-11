export default function Hero() {
  return (
    <header style={{ 
      background: 'linear-gradient(135deg, var(--color-blue) 0%, var(--color-purple) 100%)',
      padding: '100px 20px',
      textAlign: 'center'
    }}>
      <h1 style={{ fontFamily: 'var(--font-hero)', fontSize: '4rem', marginBottom: '20px' }}>
        Think. Create. Build.
      </h1>
      <p style={{ fontFamily: 'var(--font-titles)', fontSize: '1.5rem', fontWeight: '500', marginBottom: '10px' }}>
        Your idea could be the beginning of something bigger.
      </p>
      <p style={{ maxWidth: '600px', margin: '0 auto 40px auto', color: '#e0e0e0' }}>
        An experience where creativity meets entrepreneurship. Explore ideas, discover problems and imagine the startups of tomorrow.
      </p>
      <a href="#inscription">
        <button style={{ backgroundColor: 'var(--color-orange)', color: 'white', padding: '16px 40px', fontSize: '1.2rem' }}>
          REGISTER NOW →
        </button>
      </a>
    </header>
  )
}