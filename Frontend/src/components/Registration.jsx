
export default function Registration() {
  return (
    <section
      id="inscription"
      style={{
        padding: '80px 20px',
        backgroundColor: 'var(--color-light)',
        color: 'var(--color-dark)'
      }}
    >
      <div
        style={{
          maxWidth: '800px',
          margin: '0 auto',
          backgroundColor: 'white',
          padding: '30px',
          borderRadius: 'var(--radius)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
        }}
      >
        <h2
          style={{
            textAlign: 'center',
            fontSize: '2rem',
            marginBottom: '10px',
            color: 'var(--color-blue)'
          }}
        >
          Inscription
        </h2>

        <p
          style={{
            textAlign: 'center',
            marginBottom: '30px',
            color: '#555'
          }}
        >
          Rejoignez l'aventure Founders Camp. C'est gratuit !
        </p>

        <iframe
          src="https://docs.google.com/forms/d/e/1FAIpQLScYNRCd3I_7ma2xyXZaKFGx6CKzar27SRli2PrzKWPAmd3xFQ/viewform?embedded=true"
          width="100%"
          height="1500"
          frameBorder="0"
          marginHeight="0"
          marginWidth="0"
          title="Formulaire d'inscription Founders Camp"
          style={{
            border: 'none',
            display: 'block',
            width: '100%',
            minHeight: '1200px'
          }}
        >
          Chargement…
        </iframe>
      </div>
    </section>
  )
}
