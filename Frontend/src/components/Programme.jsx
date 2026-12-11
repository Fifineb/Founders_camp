
const programme = [
  {
    day: "DAY 1",
    date: "14 DÉCEMBRE 2026",
    title: "Accueil, découverte et génération des idées",
    color: "var(--color-orange)",
    activities: [
      ["09h00 – 09h30", "Check-in et accueil des participants"],
      ["09h30 – 10h30", "Ouverture officielle, présentation du Founders Camp et introduction à l'entrepreneuriat"],
      ["10h30 – 12h30", "Workshop 01 : Team Building – activités interactives pour apprendre à se connaître et renforcer l'esprit d'équipe"],
      ["12h30 – 13h30", "Pause déjeuner"],
      ["13h30 – 14h30", "Workshop 02 : Brainstorming – identification des problématiques et génération d'idées de projets"],
      ["14h30 – 17h30", "Travail en équipes : choix des idées, réflexion autour des solutions et première structuration des projets"]
    ]
  },
  {
    day: "DAY 2",
    date: "15 DÉCEMBRE 2026",
    title: "Développement et concrétisation des idées",
    color: "var(--color-purple)",
    activities: [
      ["08h30 – 09h00", "Check-in et accueil"],
      ["09h00 – 12h00", "Workshop 03 : Business Model Canvas (BMC) – apprendre à structurer et développer son modèle économique"],
      ["12h00 – 13h30", "Pause déjeuner"],
      ["13h30 – 15h30", "Workshop 04 : Prototypage – introduction aux prototypes et mise en pratique"],
      ["15h30 – 17h00", "Travail en équipes : développement des prototypes, amélioration des idées et finalisation des projets"]
    ]
  },
  {
    day: "DAY 3",
    date: "16 DÉCEMBRE 2026",
    title: "PITCH DAY – Présentation et récompenses",
    color: "var(--color-orange)",
    activities: [
      ["08h30 – 09h00", "Check-in et accueil"],
      ["09h00 – 10h30", "Workshop 05 : Pitch – techniques de présentation et préparation au pitch devant le jury"],
      ["10h30 – 11h30", "Finalisation des présentations et dernières préparations en équipes"],
      ["11h30 – 13h00", "Pause déjeuner"],
      ["13h00 – 16h00", "Pitch Day : présentation des projets devant le jury"],
      ["16h00 – 16h30", "Délibération du jury"],
      ["16h30 – 17h00", "Annonce des équipes gagnantes, remise des prix et des attestations, clôture de l'événement"]
    ]
  }
]

export default function Programme() {
  return (
    <section
      id="programme"
      style={{
        padding: '80px 20px',
        backgroundColor: '#1a1a1a',
        color: 'white'
      }}
    >
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>

        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <p style={{
            color: 'var(--color-orange)',
            fontWeight: '700',
            letterSpacing: '3px',
            marginBottom: '12px'
          }}>
            14 • 15 • 16 DÉCEMBRE 2026
          </p>

          <h2 style={{
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            marginBottom: '15px'
          }}>
            Programme détaillé
          </h2>

          <p style={{ color: '#aaa', fontSize: '1rem' }}>
            THE FOUNDERS CAMP – IDEATHON & BOOTCAMP
          </p>
        </div>

        {/* Programme des 3 jours */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '50px'
        }}>
          {programme.map((day, index) => (
            <div key={day.day}>

              {/* Day Header */}
              <div style={{
                borderLeft: `4px solid ${day.color}`,
                paddingLeft: '20px',
                marginBottom: '25px'
              }}>
                <span style={{
                  color: day.color,
                  fontWeight: '800',
                  letterSpacing: '2px',
                  fontSize: '0.9rem'
                }}>
                  {day.day} — {day.date}
                </span>

                <h3 style={{
                  fontSize: '1.5rem',
                  marginTop: '8px',
                  marginBottom: '0'
                }}>
                  {day.title}
                </h3>
              </div>

              {/* Activities */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                paddingLeft: '10px'
              }}>
                {day.activities.map(([time, activity], i) => (
                  <div
                    key={i}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'minmax(125px, 180px) 1fr',
                      gap: '15px',
                      padding: '18px',
                      backgroundColor: '#242424',
                      borderRadius: '10px',
                      border: '1px solid #333',
                      alignItems: 'start'
                    }}
                  >
                    <span style={{
                      color: day.color,
                      fontWeight: '700',
                      fontSize: '0.9rem'
                    }}>
                      {time}
                    </span>

                    <span style={{
                      color: '#eee',
                      lineHeight: '1.6',
                      fontSize: '0.95rem'
                    }}>
                      {activity}
                    </span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{
          marginTop: '60px',
          padding: '30px 20px',
          textAlign: 'center',
          borderTop: '1px solid #444'
        }}>
          <h3 style={{
            color: 'var(--color-orange)',
            fontSize: '1.4rem'
          }}>
            Fin du Founders Camp – 2nd Edition
          </h3>
          <p style={{ color: '#aaa', marginTop: '10px' }}>
            Think. Create. Build.
          </p>
        </div>

      </div>
    </section>
  )
}
