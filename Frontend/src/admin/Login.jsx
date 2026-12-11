import { useState } from 'react'

export default function Login({ onLogin }) {
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulation d'une connexion (à relier au backend plus tard)
    if (password === 'admin123') {
      onLogin()
    } else {
      alert('Mot de passe incorrect')
    }
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: 'var(--color-dark)' }}>
      <form onSubmit={handleSubmit} style={{ backgroundColor: '#1a1a1a', padding: '40px', borderRadius: 'var(--radius)', width: '100%', maxWidth: '400px' }}>
        <h2 style={{ color: 'var(--color-orange)', marginBottom: '20px', textAlign: 'center' }}>Admin Login</h2>
        <input 
          type="password" 
          placeholder="Mot de passe" 
          value={password} 
          onChange={e => setPassword(e.target.value)}
          style={{ width: '100%', padding: '12px', marginBottom: '20px', borderRadius: '8px', border: 'none' }}
        />
        <button type="submit" style={{ width: '100%', backgroundColor: 'var(--color-blue)', color: 'white', padding: '12px' }}>Se connecter</button>
      </form>
    </div>
  )
}