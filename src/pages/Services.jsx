import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import './Services.css'

const services = [
  { id: 1, title: 'General Consultation', category: 'General', desc: 'Personal health review, preventive advice, and specialist referrals.' },
  { id: 2, title: 'Dermatology Care', category: 'Skin', desc: 'Advanced skin diagnosis, acne care, and cosmetic support.' },
  { id: 3, title: 'Pediatric Wellness', category: 'Children', desc: 'Child development checks, vaccination follow-up, and family care.' },
  { id: 4, title: 'Cardiac Screening', category: 'Heart', desc: 'Heart health monitoring, ECG review, and risk assessment.' },
  { id: 5, title: 'Telemedicine Visit', category: 'Online', desc: 'Fast remote consultations with specialist doctors from home.' },
  { id: 6, title: 'Nutrition Planning', category: 'Wellness', desc: 'Diet and wellness guidance for personalized meal planning.' }
]

const categories = ['All', 'General', 'Skin', 'Children', 'Heart', 'Online', 'Wellness']

const badges = {
  General: 'Doctor-led',
  Skin: 'Expert care',
  Children: 'Family first',
  Heart: 'Cardio support',
  Online: 'Remote care',
  Wellness: 'Personal plan'
}

export default function Services(){
  const [search, setSearch] = useState('')
  const [active, setActive] = useState('All')

  const filtered = useMemo(() => {
    return services.filter(service => {
      const matchesCategory = active === 'All' || service.category === active
      const matchesSearch = service.title.toLowerCase().includes(search.toLowerCase()) || service.desc.toLowerCase().includes(search.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [search, active])

  return (
    <section className="container services-section">
      <div className="services-grid">
        <div>
          <div className="services-badge-container">
            <span className="services-badge-dot"></span>
            Service excellence for healthcare
          </div>
          <h1 className="services-title">Services designed to make every appointment effortless.</h1>
          <p className="services-subtitle">Search, filter, and book the right care with clear pricing, expert specialists, and a premium scheduling flow.</p>
          
          <div className="services-filter-buttons">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActive(category)}
                className={`service-filter-btn ${active === category ? 'active' : ''}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="services-search-card">
          <div className="services-search-header">
            <div>
              <p className="services-search-eyebrow">Search services</p>
              <h2 className="services-search-title">Find your next visit</h2>
            </div>
            <div className="services-search-badge">Clean</div>
          </div>

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or description"
            className="services-search-input"
          />

          <div className="services-list">
            {filtered.length ? filtered.map(service => (
              <motion.div key={service.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28 }} className="service-item-card">
                <div className="service-item-header">
                  <div>
                    <p className="service-item-category">{service.category}</p>
                    <h3 className="service-item-title">{service.title}</h3>
                  </div>
                  <span className="service-item-badge">{badges[service.category]}</span>
                </div>
                <p className="service-item-desc">{service.desc}</p>
              </motion.div>
            )) : <div className="services-empty">No services match your search.</div>}
          </div>
        </div>
      </div>
    </section>
  )
}
