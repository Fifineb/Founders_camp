
export default function Hero() {
  return (
    <header
      style={{
        background: 'linear-gradient(135deg, #151515 65%, #00d5e8 150%)',
        padding: '100px 20px',
        textAlign: 'center',
        color: '#f7f7f7'
      }}
    >
      <h1
        style={{
          fontFamily: 'var(--font-hero)',
          fontSize: '4rem',
          marginBottom: '20px',
          color: '#f7f7f7'
        }}
      >
        Think. Create. Build.
      </h1>

      <p
        style={{
          fontFamily: 'var(--font-titles)',
          fontSize: '1.5rem',
          fontWeight: '500',
          marginBottom: '10px',
          color: '#00d5e8'
        }}
      >
        Your idea could be the beginning of something bigger.
      </p>

      <p
        style={{
          maxWidth: '600px',
          margin: '0 auto 40px auto',
          color: '#f7f7f7',
          lineHeight: '1.7'
        }}
      >
        An experience where creativity meets entrepreneurship. Explore ideas,
        discover problems and imagine the startups of tomorrow.
      </p>

      <a href="#inscription" style={{ textDecoration: 'none' }}>
        <button
          style={{
            backgroundColor: '#ff5001',
            color: '#f7f7f7',
            padding: '18px 40px',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          REGISTER NOW →
        </button>
      </a>
    </header>
  )
}
