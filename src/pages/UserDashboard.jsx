import './Dashboards.css'

const stats = [
  { title: 'Scheduled', value: '7', label: 'Upcoming visits' },
  { title: 'Completed', value: '18', label: 'Past appointments' },
  { title: 'Saved', value: '4', label: 'Favorite doctors' },
  { title: 'Messages', value: '3', label: 'New notifications' }
]

const appointments = [
 [
  {
    id: 'B-1023',
    doctor: 'Dr. Arjun Reddy',
    date: 'June 1, 2026',
    time: '10:00 AM',
    status: 'Confirmed'
  },

  {
    id: 'B-1027',
    doctor: 'Dr. Priya Sharma',
    date: 'June 3, 2026',
    time: '1:30 PM',
    status: 'Pending'
  },

  {
    id: 'B-1035',
    doctor: 'Dr. Rahul Verma',
    date: 'June 8, 2026',
    time: '9:15 AM',
    status: 'Completed'
  }
]
]

const statusClasses = {
  Confirmed: 'status-confirmed',
  Pending: 'status-pending',
  Completed: 'status-completed'
}

export default function UserDashboard(){
  return (
    <section className="container dashboard-section">
      <div className="dashboard-header">
        <p className="dashboard-eyebrow">Medicare Hub — Patient dashboard</p>
        <h1 className="dashboard-title">Your health schedule at a glance.</h1>
        <p className="dashboard-subtitle">View upcoming appointments, manage your bookings, and access important patient information quickly.</p>
      </div>

      <div className="dashboard-stats-grid">
        {stats.map(item => (
          <div key={item.title} className="stat-card">
            <p className="stat-title">{item.title}</p>
            <p className="stat-value">{item.value}</p>
            <p className="stat-label">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="dashboard-table-container">
        <div className="dashboard-table-header">
          <div>
            <h2 className="table-header-title">Upcoming appointments</h2>
            <p className="table-header-subtitle">Review your scheduled care and status updates.</p>
          </div>
          <button className="btn-primary-sm">Schedule new visit</button>
        </div>
        <div className="table-wrapper">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Booking</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map(appointment => (
                <tr key={appointment.id}>
                  <td className="td-strong">{appointment.id}</td>
                  <td>{appointment.doctor}</td>
                  <td>{appointment.date}</td>
                  <td>{appointment.time}</td>
                  <td>
                    <span className={`status-badge ${statusClasses[appointment.status]}`}>{appointment.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
