import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { useNavigate, Link } from 'react-router-dom'
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline'
import './Auth.css'

export default function Register(){
  const [showPassword, setShowPassword] = useState(false)
  const { register, handleSubmit, formState:{errors} } = useForm()
  const nav = useNavigate()

  const onSubmit = data => {
    toast.success('Account created (demo)')
    nav('/login')
  }

  return (
    <section className="auth-section">
      <div className="container" style={{display: 'flex', justifyContent: 'center'}}>
        <div className="auth-card">
          <div className="auth-header">
            <p className="auth-eyebrow">New patient signup</p>
            <h1 className="auth-title">Create your account</h1>
            <p className="auth-subtitle">Join today to book appointments, review care history, and manage your health journey.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
            <div className="auth-form-group">
              <label className="auth-label">Full name</label>
              <input type="text" {...register('name',{required:true})} placeholder="Jane Doe" className="auth-input" />
              {errors.name && <p className="auth-error">Name is required.</p>}
            </div>

            <div className="auth-form-group">
              <label className="auth-label">Email address</label>
              <input type="email" {...register('email',{required:true})} placeholder="you@example.com" className="auth-input" />
              {errors.email && <p className="auth-error">Email is required.</p>}
            </div>

            <div className="auth-form-group">
              <label className="auth-label">Password</label>
              <div className="auth-input-wrapper">
                <input type={showPassword ? 'text' : 'password'} {...register('password',{required:true,minLength:6})} placeholder="Create password" className="auth-input has-icon" />
                <button type="button" onClick={() => setShowPassword(v => !v)} className="auth-icon-btn">
                  {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
                </button>
              </div>
              {errors.password && <p className="auth-error">Password must be at least 6 characters.</p>}
            </div>

            <button className="btn-auth">Register</button>
          </form>

          <div className="auth-footer">
            <p className="auth-footer-text">Already have an account? <Link to="/login" className="auth-footer-link">Sign in</Link></p>
          </div>
        </div>
      </div>
    </section>
  )
}
