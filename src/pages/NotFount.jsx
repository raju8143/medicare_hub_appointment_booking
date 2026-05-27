import { Link } from 'react-router-dom'
import './Info.css'

export default function NotFount(){
  return (
    <div className="container not-found-section">
      <h1 className="not-found-title">404</h1>
      <p className="not-found-subtitle">Page not found</p>
      <Link to="/" className="btn-primary" style={{marginTop: '1.5rem'}}>Go Home</Link>
    </div>
  )
}
