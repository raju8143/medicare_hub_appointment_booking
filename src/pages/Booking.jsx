import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import doctors from '../data/doctors'
import { toast } from 'react-toastify'
import './Booking.css'

const timeOptions = ['08:30', '09:45', '11:00', '13:15', '14:30', '16:00']

function Booking(){
  const [params] = useSearchParams()
  const doctorId = params.get('doctor')
  const timeParam = params.get('time')
  const doctor = useMemo(() => doctors.find(d => d.id === doctorId), [doctorId])

  const [form, setForm] = useState({name:'', date:'', time: timeParam || ''})

  useEffect(() => {
    if(doctor && !form.time && doctor.slots?.length) setForm(f => ({...f, time: doctor.slots[0]}))
  }, [doctor])

  const submit = (e) => {
    e.preventDefault()
    toast.success('Appointment booked successfully')
  }

  return (
    <section className="container booking-section">
      <div className="booking-grid">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.32 }} className="booking-form-card">
          <div className="booking-header">
            <p className="booking-eyebrow">Medicare Hub — Appointment booking</p>
            <h1 className="booking-title">Reserve your next consultation with ease.</h1>
            <p className="booking-subtitle">Select date, time, and doctor availability in a clean and intuitive booking flow designed for modern patients.</p>
          </div>

          <div className="booking-doctor-card">
            <p className="booking-section-eyebrow">Selected doctor</p>
            <div className="booking-doctor-info">
              <div>
                <p className="booking-doctor-name">{doctor?.name || 'General Care'}</p>
                <p className="booking-doctor-specialty">{doctor?.specialty || 'Holistic health support'}</p>
              </div>
              <span className="booking-doctor-status">{doctor ? 'Available now' : 'Open schedule'}</span>
            </div>
          </div>

          <div className="booking-date-card">
            <div className="booking-date-grid">
              <div>
                <p className="form-group-label">Date</p>
                <input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} className="form-control" />
              </div>
              <div>
                <p className="form-group-label">Time slot</p>
                <select value={form.time} onChange={e=>setForm({...form,time:e.target.value})} className="form-control">
                  <option value="">Select a time</option>
                  {(doctor?.slots || timeOptions).map(slot => <option key={slot} value={slot}>{slot}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="booking-quick-details">
            <p className="booking-section-eyebrow">Quick details</p>
            <div className="quick-details-grid">
              <div className="quick-detail-box">
                <p className="quick-detail-label">Duration</p>
                <p className="quick-detail-value">30 min</p>
              </div>
              <div className="quick-detail-box">
                <p className="quick-detail-label">Location</p>
                <p className="quick-detail-value">Online / Clinic</p>
              </div>
              <div className="quick-detail-box">
                <p className="quick-detail-label">Support</p>
                <p className="quick-detail-value">24/7</p>
              </div>
            </div>
          </div>

          <form onSubmit={submit} className="booking-form">
            <div className="booking-form-row">
              <label className="form-field-container">
                <span className="form-field-label">Full name</span>
                <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="John Doe" className="form-field-input" />
              </label>
              <label className="form-field-container">
                <span className="form-field-label">Email address</span>
                <input type="email" placeholder="you@example.com" className="form-field-input" />
              </label>
            </div>
            <button type="submit" className="btn-submit">Confirm appointment</button>
          </form>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.32, delay: 0.08 }} className="booking-insights-card">
          <div className="insights-content">
            <div>
              <p className="insights-eyebrow">Booking insights</p>
              <h2 className="insights-title">Smart patient scheduling made simple.</h2>
            </div>
            <div className="insights-box">
              <p className="insights-text">Your appointment is safely captured and will be confirmed with a follow-up reminder before the visit.</p>
            </div>
            <div className="insights-list">
              {['Real-time availability', 'Smart slot selection', 'Secure booking flow'].map((item) => (
                <div key={item} className="insight-item">{item}</div>
              ))}
            </div>
            <div className="insights-box">
              <p className="insights-footer-eyebrow">Why choose this flow</p>
              <p className="insights-footer-text">Designed to reduce friction and keep every step smooth, friendly, and easy to scan on desktop or mobile.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Booking