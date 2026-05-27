import { Link } from 'react-router-dom'
import doctors from '../data/doctors'
import DoctorCard from '../components/DoctorCard'
import './Home.css'

const stats = [
  { value: '98%', label: 'Patient satisfaction' },
  { value: '24/7', label: 'Support access' },
  { value: '12K+', label: 'Appointments booked' }
]

const benefits = [
  'Smart appointment reminders',
  'Instant doctor matching',
  'Secure patient records',
  'Easy rescheduling tools'
]

export default function Home(){
  return (
    <main>
      <section className="hero-section">
        <div className="hero-blur-1"></div>
        <div className="hero-blur-2"></div>
        <div className="container hero-content">
          <div className="hero-grid">
            <div>
              <span className="hero-badge">Medicare Hub — Premium healthcare experience</span>
              <h1 className="hero-title">Book world-class care with confidence and speed.</h1>
              <p className="hero-subtitle">A modern appointment platform for patients, clinics, and specialists. Enjoy fast scheduling, reminders, and a polished booking experience.</p>
              
              <div className="hero-actions">
                <Link to="/doctors" className="btn-primary-large">Find Doctors</Link>
                <Link to="/services" className="btn-secondary">Explore Services</Link>
              </div>

              <div className="hero-stats">
                {stats.map((item) => (
                  <div key={item.label} className="hero-stat-card">
                    <p className="hero-stat-value">{item.value}</p>
                    <p className="hero-stat-label">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-right-col">
              <div className="hero-feature-card">
                <div className="hero-feature-header">
                  <div>
                    <p className="hero-feature-eyebrow">Fast bookings</p>
                    <h2 className="hero-feature-title">Modern appointment dashboard</h2>
                  </div>
                  <div className="hero-feature-live">Live</div>
                </div>
                <ul className="hero-feature-list">
                  {benefits.map((item) => (
                    <li key={item} className="hero-feature-item">{item}</li>
                  ))}
                </ul>
              </div>

              <div className="hero-doctors-card">
                <p className="hero-doctors-eyebrow">Featured doctors</p>
                <div className="hero-doctors-grid">
                  {doctors.slice(0, 3).map((doctor) => (
                    <DoctorCard key={doctor.id} doctor={doctor} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container features-section">
        <div className="features-header">
          <p className="features-eyebrow">Trusted healthcare scheduling</p>
          <h2 className="features-title">Medicare Hub is built for modern patients and busy clinics.</h2>
          <p className="features-subtitle">Every interaction has clean spacing, balanced cards, and a premium SaaS aesthetic for confident healthcare workflows.</p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <p className="feature-card-eyebrow">Smart scheduling</p>
            <h3 className="feature-card-title">Instant booking flow</h3>
            <p className="feature-card-desc">Smooth appointment search, availability, and calendar selection in one place.</p>
          </div>
          <div className="feature-card">
            <p className="feature-card-eyebrow">Patient care</p>
            <h3 className="feature-card-title">Care-focused design</h3>
            <p className="feature-card-desc">A calming interface with soft shadows and clear call-to-action hierarchy.</p>
          </div>
          <div className="feature-card">
            <p className="feature-card-eyebrow">Expert support</p>
            <h3 className="feature-card-title">Dedicated quality</h3>
            <p className="feature-card-desc">Easy navigation, useful feedback, and a polished user journey across devices.</p>
          </div>
        </div>
      </section>
    </main>
  )
}
