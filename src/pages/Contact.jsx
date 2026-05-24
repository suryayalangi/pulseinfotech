import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}! We'll contact you soon.`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" style={{ padding: "100px 5%", background: "rgba(255,255,255,0.015)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="section-tag">Get in Touch</div>
          <h2 className="section-title">Let's Work Together</h2>
          <p className="section-desc" style={{ margin: "0 auto" }}>
            Have a project in mind? We'd love to hear about it. Reach out and let's create something amazing together.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, maxWidth: 1000, margin: "0 auto" }} className="grid-2">
          {/* Contact Info */}
          <div>
            <h3 style={{ fontFamily: "var(--font-head)", fontSize: 24, fontWeight: 700, marginBottom: 32 }}>
              Contact Information
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>📧 Email</div>
                <p style={{ color: "var(--cyan)" }}>sales@pulseinfotech.com</p>
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>📞 Phone</div>
                <p style={{ color: "var(--cyan)" }}>+91 98765 43210</p>
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>📍 Location</div>
                <p style={{ color: "var(--gray)" }}>Ahmedabad, India</p>
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Follow Us</div>
                <div style={{ display: "flex", gap: 12 }}>
                  {['IN', 'TW', 'FB', 'IG'].map(s => (
                    <button key={s} style={{
                      padding: "8px 12px", borderRadius: 8,
                      background: "rgba(124,58,237,0.15)", border: "1px solid rgba(167,139,250,0.25)",
                      color: "var(--cyan)", cursor: "pointer", fontSize: 12, fontWeight: 600,
                    }}>{s}</button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="card" style={{ padding: 40 }}>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div>
                <label className="form-label">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Your email"
                  required
                />
              </div>
              <div>
                <label className="form-label">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Your message"
                  required
                  style={{ resize: "vertical", minHeight: 120 }}
                />
              </div>
              <button type="submit" className="btn-primary" style={{ border: "none", cursor: "pointer" }}>
                Send Message →
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
