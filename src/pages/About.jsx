import './Info.css'

export default function About(){
  const stats = [
    { value: '350+', label: 'Trusted specialists' },
    { value: '24/7', label: 'Support access' },
    { value: '98%', label: 'Appointment satisfaction' }
  ]

  return (
    <section className="container info-section">
      <div className="about-grid">
        <div>
          <span className="info-eyebrow">About the platform</span>
          <h1 className="info-title">Medicare Hub — premium healthcare booking, designed for modern patients.</h1>
          <p className="info-subtitle">Medicare Hub is a full-featured online appointment platform built for smooth scheduling, specialist discovery, and a delightful patient experience.</p>
          <div className="about-stats-grid">
            {stats.map(item => (
              <div key={item.label} className="about-stat-card">
                <p className="about-stat-value">{item.value}</p>
                <p className="about-stat-label">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="about-promo-card">
          <h2 className="about-promo-title">Built to inspire confidence in every booking.</h2>
          <p className="about-promo-text">The design system uses thoughtful spacing, elegant cards, soft shadows, glassmorphism accents and animated interactions for a premium SaaS feel.</p>
        </div>
      </div>
    </section>
  )
}
