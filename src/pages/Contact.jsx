import './Info.css'

export default function Contact(){
  return (
    <section className="container info-section">
      <div className="contact-grid">
        <div>
          <span className="info-eyebrow">Get in touch</span>
          <h1 className="info-title">Contact the Medicare Hub support team.</h1>
          <p className="info-subtitle">We're here to help you with your Medicare Hub booking experience, account questions, and clinical support needs.</p>

          <div className="contact-info-boxes">
            <div className="contact-info-box">
              <p className="contact-info-label">Email</p>
              <p className="contact-info-value">support@medicarehub.example</p>
            </div>
            <div className="contact-info-box">
              <p className="contact-info-label">Phone</p>
              <p className="contact-info-value">+1 (555) 555-5555</p>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <h2 className="contact-form-title">Send a message</h2>
          <p className="contact-form-subtitle">We typically respond within 1 business day.</p>
          <form className="contact-form">
            <input className="contact-input" placeholder="Full name" />
            <input className="contact-input" placeholder="Email address" />
            <textarea className="contact-textarea" placeholder="How can we help?" />
            <button className="btn-primary" style={{marginTop: '0.5rem'}}>Send request</button>
          </form>
        </div>
      </div>
    </section>
  )
}
