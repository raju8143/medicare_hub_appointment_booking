import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import './Navbar.css'

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location])

  const NavItem = ({ to, children }) => (
    <NavLink
      to={to}
      className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
    >
      {children}
    </NavLink>
  )

  return (
    <header className={`navbar-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <Link to="/" className="navbar-brand">
          <img
            src="/Medicare Hub logo.png"
            alt="Medicare Hub Logo"
            className="navbar-logo-img"
          />
          <div>
            <p className="navbar-title">Medicare Hub</p>
            <p className="navbar-subtitle">Premium healthcare platform</p>
          </div>
        </Link>

        <nav className="navbar-nav">
          <NavItem to="/">Home</NavItem>
          <NavItem to="/services">Services</NavItem>
          <NavItem to="/doctors">Doctors</NavItem>
          <NavItem to="/dashboard">Dashboard</NavItem>
          <NavItem to="/about">About</NavItem>
          <NavItem to="/contact">Contact</NavItem>
        </nav>

        <div className="navbar-actions">
          <Link to="/login" className="nav-login">Login</Link>
          <Link to="/register" className="btn-primary">Register</Link>
        </div>

        <button className="nav-toggle" onClick={() => setOpen(v => !v)} aria-label="Toggle menu">
          {open ? <XMarkIcon className="nav-toggle-icon" /> : <Bars3Icon className="nav-toggle-icon" />}
        </button>
      </div>

      {open && (
        <div className="mobile-menu">
          <div className="mobile-menu-inner">
            <NavItem to="/">Home</NavItem>
            <NavItem to="/services">Services</NavItem>
            <NavItem to="/doctors">Doctors</NavItem>
            <NavItem to="/dashboard">Dashboard</NavItem>
            <NavItem to="/about">About</NavItem>
            <NavItem to="/contact">Contact</NavItem>
            <div className="mobile-actions">
              <Link to="/login" className="mobile-login">Login</Link>
              <Link to="/register" className="btn-primary" style={{ width: '100%' }}>Register</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar