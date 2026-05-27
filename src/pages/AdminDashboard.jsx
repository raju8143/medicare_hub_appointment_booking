import './Dashboards.css'

export default function AdminDashboard(){
  const stats = [
    { title: 'Total Users', value: '1,234', change: '+8.1%' },
    { title: 'Appointments', value: '284', change: '+12.4%' },
    { title: 'Revenue', value: '$72.4K', change: '+5.2%' },
    { title: 'Open Requests', value: '18', change: '-2.3%' }
  ]

  const appointments = [
    { id: 'A001', patient: 'Ava Johnson', doctor: 'Dr. Emma Thompson', status: 'Confirmed', date: '2026-06-01' },
    { id: 'A002', patient: 'Liam Carter', doctor: 'Dr. Raj Patel', status: 'Pending', date: '2026-06-03' },
    { id: 'A003', patient: 'Mia Wong', doctor: 'Dr. Ana García', status: 'Cancelled', date: '2026-06-05' }
  ]

  const statusStyles = {
    Confirmed: 'status-confirmed',
    Pending: 'status-pending',
    Cancelled: 'status-cancelled'
  }

  return (
    <section className="container dashboard-section">
      <div className="admin-overview-grid">
        <div className="admin-overview-card">
          <p className="dashboard-eyebrow">Medicare Hub — Admin overview</p>
          <h1 className="dashboard-title">Operational analytics</h1>
          <p className="dashboard-subtitle">A polished admin dashboard with modern metrics and appointment management at a glance.</p>
        </div>
        <div className="admin-performance-card">
          <p className="admin-performance-eyebrow">Performance</p>
          <h2 className="admin-performance-title">Review growth and engagement.</h2>
          <p className="admin-performance-text">Monitor key clinic metrics, schedule health, and requests in a clean dashboard layout.</p>
        </div>
      </div>

      <div className="dashboard-stats-grid">
        {stats.map(item => (
          <div key={item.title} className="stat-card">
            <p className="stat-label" style={{textTransform:'none'}}>{item.title}</p>
            <p className="stat-value">{item.value}</p>
            <p className="stat-label">{item.change}</p>
          </div>
        ))}
      </div>

      <div className="dashboard-table-container">
        <div className="dashboard-table-header">
          <div>
            <h2 className="table-header-title">Recent appointments</h2>
            <p className="table-header-subtitle">Track the latest bookings and manage status updates.</p>
          </div>
          <button className="btn-primary-sm">View all reports</button>
        </div>

        <div className="table-wrapper">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map(row => (
                <tr key={row.id}>
                  <td className="td-strong">{row.id}</td>
                  <td>{row.patient}</td>
                  <td>{row.doctor}</td>
                  <td>{row.date}</td>
                  <td>
                    <span className={`status-badge ${statusStyles[row.status]}`}>{row.status}</span>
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
