import { useState } from 'react'

export default function FAQ() {
  const faqs = [
    { q: "Faut-il savoir coder ?", a: "Non, absolument pas. L'ideathon se concentre sur l'idée et le business model. Les profils non-techniques sont très recherchés." },
    { q: "Faut-il avoir déjà une idée ?", a: "Non. Vous pouvez venir avec une idée ou en trouver une sur place en explorant les thématiques proposées." },
    { q: "Peut-on venir seul ?", a: "Oui, nous formerons des équipes le jour de l'événement pour ceux qui viennent seuls." },
    { q: "Combien ça coûte ?", a: "L'événement est entièrement gratuit pour les étudiants de l'USTHB." }
  ]

  return (
    <section style={{ padding: '80px 20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '40px' }}>Questions Fréquentes</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {faqs.map((faq, index) => (
          <details key={index} style={{ backgroundColor: '#1a1a1a', padding: '20px', borderRadius: 'var(--radius)', cursor: 'pointer' }}>
            <summary style={{ fontWeight: '600', fontSize: '1.1rem', color: 'var(--color-orange)', outline: 'none' }}>{faq.q}</summary>
            <p style={{ marginTop: '15px', color: '#ccc' }}>{faq.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}