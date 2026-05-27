import { Link } from 'react-router-dom'
import './DoctorCard.css'

export default function DoctorCard({ doctor }) {
  return (
    <article className="doctor-card">
      {/* Top Section */}
      <div className="doctor-card-top">
        {/* Doctor Info */}
        <div className="doctor-card-info">
          {/* Avatar */}
          <div className="doctor-avatar">
            {doctor.name?.split(' ')[1]?.[0] || 'D'}
          </div>

          {/* Name & Specialty */}
          <div>
            <h3 className="doctor-name">
              {doctor.name}
            </h3>
            <p className="doctor-specialty">
              {doctor.specialty}
            </p>
            <p className="doctor-location">
              {doctor.location}
            </p>
          </div>
        </div>

        {/* Rating */}
        <div className="doctor-rating">
          ⭐{doctor.rating}
        </div>
      </div>

      {/* Bio */}
      <p className="doctor-bio">
        {doctor.bio}
      </p>

      {/* Bottom Section */}
      <div className="doctor-card-bottom">
        {/* Experience & Availability */}
        <div className="doctor-badges">
          <span className="badge-exp">
            {doctor.experience} Years Exp
          </span>

          <span className={`badge-status ${doctor.availability === 'Available' ? 'available' : 'unavailable'}`}>
            {doctor.availability}
          </span>
        </div>

        {/* Button */}
        <Link to={`/doctors/${doctor.id}`} className="btn-view">
          View Profile
        </Link>
      </div>
    </article>
  )
}