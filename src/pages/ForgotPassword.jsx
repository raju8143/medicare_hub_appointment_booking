import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { Link } from 'react-router-dom'
import './Auth.css'

export default function ForgotPassword(){
  const { register, handleSubmit } = useForm()
  const onSubmit = data => toast.info('Password reset link sent (demo)')

  return (
    <section className="auth-section">
      <div className="container" style={{display: 'flex', justifyContent: 'center'}}>
        <div className="auth-card">
          <div className="auth-header">
            <p className="auth-eyebrow">Forgot your password?</p>
            <h1 className="auth-title">Reset your access</h1>
            <p className="auth-subtitle">Enter your email and we’ll send a secure reset link right away.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
            <div className="auth-form-group" style={{padding: '1.25rem', backgroundColor: 'var(--surface-soft)', borderRadius: '1.5rem'}}>
              <label className="auth-label">Email address</label>
              <input type="email" {...register('email',{required:true})} placeholder="you@example.com" className="auth-input" style={{marginTop: '0.75rem'}} />
            </div>
            <button className="btn-auth">Send reset link</button>
          </form>

          <div className="auth-footer">
            <p className="auth-footer-text">Remember your password? <Link to="/login" className="auth-footer-link">Sign in</Link></p>
          </div>
        </div>
      </div>
    </section>
  )
}
