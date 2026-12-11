
export default function Registration() {
  return (
    <section
      id="inscription"
      style={{
        padding: '80px 20px',
        background: 'linear-gradient(135deg, #151515 55%, #003b46 100%)',
        color: '#f7f7f7'
      }}
    >
      <div
        style={{
          maxWidth: '800px',
          margin: '0 auto',
          backgroundColor: '#151515',
          padding: '30px',
          borderRadius: '12px',
          border: '1px solid #00d5e8',
          boxShadow: '0 10px 35px rgba(0, 213, 232, 0.12)'
        }}
      >
        <h2
          style={{
            textAlign: 'center',
            fontSize: '2rem',
            marginBottom: '10px',
            color: '#00d5e8'
          }}
        >
          Inscription
        </h2>

        <p
          style={{
            textAlign: 'center',
            marginBottom: '30px',
            color: '#f7f7f7'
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
            minHeight: '1200px',
            backgroundColor: '#151515'
          }}
        >
          Chargement…
        </iframe>
      </div>
    </section>
  )
}
