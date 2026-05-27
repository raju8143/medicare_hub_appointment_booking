import { useState } from 'react'
import doctors from '../data/doctors'
import './MyAppointments.css'

const badgeClasses = {
  Confirmed: 'status-confirmed',
  Pending: 'status-pending',
  Cancelled: 'status-cancelled',
  Completed: 'status-completed'
}

export default function MyAppointments(){
  const [appointments, setAppointments] = useState([
    {id:1, doctor:doctors[0], date:'2026-06-01', time:'10:00 AM', status:'Confirmed'},
    {id:2, doctor:doctors[1], date:'2026-06-03', time:'1:30 PM', status:'Pending'},
    {id:3, doctor:doctors[2], date:'2026-06-08', time:'9:15 AM', status:'Completed'}
  ])

  const cancel = id => setAppointments(a => a.filter(x => x.id !== id))

  return (
    <section className="container appointments-section">
      <div className="appointments-header">
        <div>
          <p className="appointments-eyebrow">Appointments</p>
          <h1 className="appointments-title">Your upcoming visits</h1>
          <p className="appointments-subtitle">Manage your next consultations with elegant reminder cards and appointment status.</p>
        </div>
        <button className="btn-primary-sm">Schedule new visit</button>
      </div>

      <div className="appointments-list">
        {appointments.map(appointment => (
          <div key={appointment.id} className="appointment-card">
            <div className="appointment-grid">
              <div className="appointment-info">
                <div className="appointment-specialty">{appointment.doctor.specialty}</div>
                <h2 className="appointment-doctor-name">{appointment.doctor.name}</h2>
                <p className="appointment-datetime">{appointment.date} • {appointment.time}</p>
              </div>
              <div className="appointment-actions">
                <span className={`status-badge ${badgeClasses[appointment.status] || ''}`}>{appointment.status}</span>
                {appointment.status !== 'Completed' && (
                  <button onClick={() => cancel(appointment.id)} className="btn-cancel">Cancel</button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
