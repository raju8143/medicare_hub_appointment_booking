import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer-wrapper">
      {/* Background Blur Effect */}
      <div className="footer-blur-1"></div>
      <div className="footer-blur-2"></div>

      <div className="container footer-content">
        {/* Top Footer */}
        <div className="footer-grid">
          {/* Brand Section */}
          <div>
            <div className="footer-brand-badge">
              Medicare Hub
            </div>

            <p className="footer-brand-desc">
              A modern healthcare appointment platform designed for smooth booking,
              secure scheduling, and premium patient experiences.
            </p>

            <div className="footer-contact">
              <p>support@appointments.com</p>
              <p>+1 (555) 555-5555</p>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="footer-heading">Product</h4>
            <ul className="footer-links">
              <li><Link to="/services" className="footer-link">Services</Link></li>
              <li><Link to="/doctors" className="footer-link">Doctors</Link></li>
              <li><Link to="/booking" className="footer-link">Book Appointment</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="footer-heading">Company</h4>
            <ul className="footer-links">
              <li><Link to="/about" className="footer-link">About Us</Link></li>
              <li><Link to="/contact" className="footer-link">Contact</Link></li>
              <li><Link to="/admin" className="footer-link">Admin Panel</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="footer-heading">Resources</h4>
            <ul className="footer-links">
              <li><Link to="/login" className="footer-link">Login</Link></li>
              <li><Link to="/register" className="footer-link">Register</Link></li>
              <li><Link to="/forgot-password" className="footer-link">Help Center</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Medicare Hub. All rights reserved.
          </p>

          
        </div>
      </div>
    </footer>
  )
}