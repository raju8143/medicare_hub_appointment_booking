import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import doctors from '../data/doctors'
import './DoctorDetails.css'

export default function DoctorDetails(){
  const { id } = useParams()
  const doctor = useMemo(() => doctors.find(d => d.id === id), [id])

  if(!doctor) return <div className="container" style={{ padding: '3.5rem 0', textAlign: 'center', color: 'var(--text-muted)' }}>Doctor not found.</div>

  return (
    <section className="container doctor-details-section">
      <div className="doctor-details-grid">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.36 }} className="doctor-details-main">
          <div className="doctor-details-header">
            <div>
              <span className="doctor-specialist-badge">Specialist</span>
              <h1 className="doctor-details-name">{doctor.name}</h1>
              <p className="doctor-details-location">{doctor.specialty} • {doctor.location}</p>
            </div>
            <div className="doctor-details-rating-card">
              <span className="doctor-details-rating-label">Rating</span>
              <p className="doctor-details-rating-value">{doctor.rating} ★</p>
            </div>
          </div>

          <div className="doctor-details-stats">
            <div className="doctor-stat-box">
              <p className="doctor-stat-label">Experience</p>
              <p className="doctor-stat-value">12 years</p>
            </div>
            <div className="doctor-stat-box">
              <p className="doctor-stat-label">Expertise</p>
              <p className="doctor-stat-value">Heart health, preventive care</p>
            </div>
          </div>

          <div className="doctor-details-content">
            <div>
              <h2 className="doctor-details-overview-title">Overview</h2>
              <p className="doctor-details-overview-text">{doctor.bio} Our appointments are carefully managed with flexible booking options and reminder support.</p>
            </div>
            <div className="doctor-details-promo">
              <p className="doctor-details-promo-label">Appointment preview</p>
              <h3 className="doctor-details-promo-title">Book a tailored session with {doctor.name}</h3>
              <p className="doctor-details-promo-text">Available slots update in real-time and support follow-up consultations.</p>
            </div>
          </div>
        </motion.div>

        <aside className="doctor-aside">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.36, delay: 0.08 }} className="slots-card">
            <div className="slots-header">
              <h3 className="slots-title">Available Slots</h3>
              <span className="slots-badge">Select</span>
            </div>
            <div className="slots-list">
              {doctor.slots.map(slot => (
                <div key={slot} className="slot-item">
                  <span className="slot-time">{slot}</span>
                  <Link to={`/booking?doctor=${doctor.id}&time=${slot}`} className="btn-book-sm">Book now</Link>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.36, delay: 0.16 }} className="checkin-card">
            <h4 className="checkin-title">Fast Check-In</h4>
            <p className="checkin-text">Book, reschedule, and get reminders instantly with the app-like booking flow.</p>
            <div className="checkin-stats">
              <div className="checkin-stat-box">
                <p className="checkin-stat-label">Next available</p>
                <p className="checkin-stat-value">Tomorrow • 09:00 AM</p>
              </div>
              <div className="checkin-stat-box">
                <p className="checkin-stat-label">Location</p>
                <p className="checkin-stat-value">Downtown Clinic</p>
              </div>
            </div>
          </motion.div>
        </aside>
      </div>
    </section>
  )
}
