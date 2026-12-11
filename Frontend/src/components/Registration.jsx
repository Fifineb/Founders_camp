import { useState } from 'react'

export default function Registration() {
  // L'état du formulaire correspond exactement à ce que ton backend attendait dans PowerShell
  const [formData, setFormData] = useState({
    lastName: '', firstName: '', email: '', phone: '',
    institution: '', level: 'Licence 3', canCode: 'oui',
    team: 'seul', themes: [], consent: false, website: ''
  })
  
  const [status, setStatus] = useState({ type: '', message: '' })

  // Gérer les changements des champs simples
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  // Gérer la sélection multiple des thématiques
  const handleThemeChange = (theme) => {
    setFormData(prev => {
      const newThemes = prev.themes.includes(theme)
        ? prev.themes.filter(t => t !== theme)
        : [...prev.themes, theme]
      return { ...prev, themes: newThemes }
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus({ type: 'loading', message: 'Envoi en cours...' })

    try {
      const API_URL = import.meta.env.VITE_API_URL || ''
      const response = await fetch(`${API_URL}/api/registrations`, {        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        setStatus({ type: 'success', message: 'Inscription réussie ! Vérifie tes emails.' })
        // Reset form
        setFormData({ lastName: '', firstName: '', email: '', phone: '', institution: '', level: 'Licence 3', canCode: 'oui', team: 'seul', themes: [], consent: false, website: '' })
      } else {
        const errorData = await response.json().catch(() => null)
        setStatus({ type: 'error', message: 'Erreur : ' + (errorData?.message || response.statusText) })
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Impossible de contacter le serveur.' })
    }
  }

  const inputStyle = { width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #444', backgroundColor: '#222', color: 'white', fontFamily: 'var(--font-body)', marginBottom: '15px' }
  const labelStyle = { display: 'block', marginBottom: '5px', fontWeight: '600', fontSize: '0.9rem' }

  return (
    <section id="inscription" style={{ padding: '80px 20px', backgroundColor: 'var(--color-light)', color: 'var(--color-dark)' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: 'white', padding: '40px', borderRadius: 'var(--radius)', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '10px', color: 'var(--color-blue)' }}>Inscription</h2>
        <p style={{ textAlign: 'center', marginBottom: '30px', color: '#555' }}>Rejoignez l'aventure Founders Camp. C'est gratuit !</p>

        <form onSubmit={handleSubmit}>
          {/* Ligne 1 : Prénom / Nom */}
          <div style={{ display: 'flex', gap: '15px' }}>
            <div style={{ flex: 1 }}>
              <label style={labelStyle}>Prénom</label>
              <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required style={inputStyle} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={labelStyle}>Nom</label>
              <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required style={inputStyle} />
            </div>
          </div>

          {/* Ligne 2 : Email / Tel */}
          <label style={labelStyle}>Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required style={inputStyle} />

          <label style={labelStyle}>Téléphone</label>
          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} style={inputStyle} />

          {/* Ligne 3 : Institution */}
          <label style={labelStyle}>Établissement / Université</label>
          <input type="text" name="institution" value={formData.institution} onChange={handleChange} required style={inputStyle} />

          {/* Selects */}
          <label style={labelStyle}>Niveau d'études</label>
          <select name="level" value={formData.level} onChange={handleChange} style={inputStyle}>
            <option value="Licence 1">Licence 1</option>
            <option value="Licence 2">Licence 2</option>
            <option value="Licence 3">Licence 3</option>
            <option value="Master 1">Master 1</option>
            <option value="Master 2">Master 2</option>
          </select>

          <label style={labelStyle}>Savez-vous coder ?</label>
          <select name="canCode" value={formData.canCode} onChange={handleChange} style={inputStyle}>
            <option value="oui">Oui</option>
            <option value="non">Non</option>
            <option value="un peu">Un peu</option>
          </select>

          {/* Thématiques */}
          <label style={labelStyle}>Quelles thématiques vous intéressent ?</label>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '15px' }}>
            {['IA & Tech', 'GreenTech', 'FinTech', 'Santé', 'Autre'].map(theme => (
              <button 
                type="button" 
                key={theme}
                onClick={() => handleThemeChange(theme)}
                style={{ 
                  padding: '8px 16px', 
                  borderRadius: '20px', 
                  border: '1px solid var(--color-blue)',
                  backgroundColor: formData.themes.includes(theme) ? 'var(--color-blue)' : 'transparent',
                  color: formData.themes.includes(theme) ? 'white' : 'var(--color-blue)'
                }}
              >
                {theme}
              </button>
            ))}
          </div>

          {/* Consentement */}
          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', marginBottom: '20px' }}>
            <input type="checkbox" name="consent" checked={formData.consent} onChange={handleChange} required style={{ marginTop: '5px' }} />
            <label style={{ fontSize: '0.85rem', color: '#555' }}>J'accepte que mes données soient traitées par le Club Projet Initiative dans le cadre de cet événement.</label>
          </div>

          {/* Honeypot (Anti-spam caché) */}
          <input type="text" name="website" value={formData.website} onChange={handleChange} style={{ display: 'none' }} tabIndex="-1" autoComplete="off" />

          <button type="submit" disabled={status.type === 'loading'} style={{ width: '100%', backgroundColor: 'var(--color-orange)', color: 'white', padding: '16px', fontSize: '1.1rem' }}>
            {status.type === 'loading' ? 'Envoi...' : "Je m'inscris"}
          </button>

          {/* Message de retour */}
          {status.message && (
            <div style={{ marginTop: '20px', padding: '15px', borderRadius: '8px', textAlign: 'center', backgroundColor: status.type === 'success' ? '#e6ffe6' : '#ffe6e6', color: status.type === 'success' ? '#006600' : '#cc0000' }}>
              {status.message}
            </div>
          )}
        </form>
      </div>
    </section>
  )
}