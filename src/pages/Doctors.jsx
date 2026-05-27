import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import doctors from '../data/doctors'
import DoctorCard from '../components/DoctorCard'
import './Doctors.css'

const specialties = ['All', 'Cardiologist', 'Dermatologist', 'Pediatrician']

export default function Doctors(){
  const [search, setSearch] = useState('')
  const [active, setActive] = useState('All')

  const filtered = useMemo(() => {
    return doctors.filter(doctor => {
      const matchesSearch = doctor.name.toLowerCase().includes(search.toLowerCase()) || doctor.specialty.toLowerCase().includes(search.toLowerCase())
      const matchesSpecialty = active === 'All' || doctor.specialty === active
      return matchesSearch && matchesSpecialty
    })
  }, [search, active])

  return (
    <section className="container doctors-section">
      <div className="doctors-header">
        <div>
          <p className="doctors-eyebrow">Expert network</p>
          <h1 className="doctors-title">Find the right specialist for your care.</h1>
        </div>
        <div className="doctors-controls">
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search doctors"
            className="doctors-search-input"
          />
          <div className="doctors-filter-buttons">
            {specialties.map(item => (
              <button
                key={item}
                onClick={() => setActive(item)}
                className={`doctor-filter-btn ${active === item ? 'active' : ''}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="doctors-grid">
        {filtered.length ? filtered.map(doctor => (
          <motion.div key={doctor.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            <DoctorCard doctor={doctor} />
          </motion.div>
        )) : <div className="doctors-empty">No doctors found yet. Try a different search term.</div>}
      </div>
    </section>
  )
}
