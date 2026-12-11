import { useState, useEffect } from 'react'

export default function Dashboard() {
  const [participants, setParticipants] = useState([])
  
  // Simulation de récupération de données (à relier au backend plus tard)
  useEffect(() => {
    setParticipants([
      { id: 1, firstName: "Ali", lastName: "Ben", email: "ali@test.com", institution: "USTHB" },
      { id: 2, firstName: "Sarah", lastName: "K", email: "sarah@test.com", institution: "ESI" }
    ])
  }, [])

  return (
    <div style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ color: 'var(--color-orange)', marginBottom: '30px' }}>Tableau de Bord - Inscriptions</h1>
      
      <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#1a1a1a', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
        <thead>
          <tr style={{ backgroundColor: 'var(--color-blue)', color: 'white', textAlign: 'left' }}>
            <th style={{ padding: '15px' }}>ID</th>
            <th style={{ padding: '15px' }}>Nom</th>
            <th style={{ padding: '15px' }}>Email</th>
            <th style={{ padding: '15px' }}>Institution</th>
          </tr>
        </thead>
        <tbody>
          {participants.map(p => (
            <tr key={p.id} style={{ borderBottom: '1px solid #333' }}>
              <td style={{ padding: '15px' }}>{p.id}</td>
              <td style={{ padding: '15px' }}>{p.firstName} {p.lastName}</td>
              <td style={{ padding: '15px' }}>{p.email}</td>
              <td style={{ padding: '15px' }}>{p.institution}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}