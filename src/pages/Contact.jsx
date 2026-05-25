import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}! We'll contact you soon.`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      style={{ padding: "clamp(50px, 10vw, 100px) 16px", background: "rgba(255,255,255,0.015)" }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "clamp(40px, 8vw, 60px)" }}>
          <div className="section-tag">Get in Touch</div>
          <h2 className="section-title">Let's Work Together</h2>
          <p className="section-desc" style={{ margin: "0 auto" }}>
            Have a project in mind? We'd love to hear about it. Reach out and
            let's create something amazing together.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(30px, 5vw, 60px)",
            maxWidth: 1000,
            margin: "0 auto",
          }}
          className="grid-2"
        >
          {/* Contact Info */}
          <div>
            <h3
              style={{
                fontFamily: "var(--font-head)",
                fontSize: "clamp(20px, 4vw, 24px)",
                fontWeight: 700,
                marginBottom: "clamp(20px, 4vw, 32px)",
              }}
            >
              Contact Information
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "clamp(16px, 3vw, 24px)" }}>
              <div>
                <div style={{ fontSize: "clamp(13px, 2.5vw, 14px)", fontWeight: 600, marginBottom: 4 }}>
                  📧 Email
                </div>
                <p style={{ color: "var(--cyan)", fontSize: "clamp(13px, 2.5vw, 15px)", margin: 0 }}>sales@pulseinfotech.com</p>
              </div>
              <div>
                <div style={{ fontSize: "clamp(13px, 2.5vw, 14px)", fontWeight: 600, marginBottom: 4 }}>
                  📞 Phone
                </div>
                <p style={{ color: "var(--cyan)", fontSize: "clamp(13px, 2.5vw, 15px)", margin: 0 }}>+91 98765 43210</p>
              </div>
              <div>
                <div style={{ fontSize: "clamp(13px, 2.5vw, 14px)", fontWeight: 600, marginBottom: 4 }}>
                  📍 Location
                </div>
                <p style={{ color: "var(--gray)", fontSize: "clamp(13px, 2.5vw, 15px)", margin: 0 }}>Ahmedabad, India</p>
              </div>
              <div>
                <div
                  style={{ fontSize: "clamp(13px, 2.5vw, 14px)", fontWeight: 600, marginBottom: 12 }}
                >
                  Follow Us
                </div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {["IN", "TW", "FB", "IG"].map((s) => (
                    <button
                      key={s}
                      style={{
                        padding: "clamp(6px, 1.5vw, 8px) clamp(10px, 2vw, 12px)",
                        borderRadius: 8,
                        background: "rgba(124,58,237,0.15)",
                        border: "1px solid rgba(167,139,250,0.25)",
                        color: "var(--cyan)",
                        cursor: "pointer",
                        fontSize: "clamp(11px, 2.5vw, 12px)",
                        fontWeight: 600,
                        transition: "all 0.2s",
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            className="card"
            style={{
              padding: "clamp(24px, 4vw, 40px)",
              background: "rgba(124,58,237,0.15)",
              border: "1px solid rgba(167,139,250,0.25)",
              borderRadius: 24,
              backdropFilter: "blur(10px)",
            }}
          >
            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: "clamp(14px, 2.5vw, 20px)" }}
            >
              <div>
                <label className="form-label" style={{ fontSize: "clamp(12px, 2.5vw, 13px)" }}>Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Your name"
                  required
                  style={{ fontSize: "clamp(13px, 2.5vw, 15px)" }}
                />
              </div>
              <div>
                <label className="form-label" style={{ fontSize: "clamp(12px, 2.5vw, 13px)" }}>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Your email"
                  required
                  style={{ fontSize: "clamp(13px, 2.5vw, 15px)" }}
                />
              </div>
              <div>
                <label className="form-label" style={{ fontSize: "clamp(12px, 2.5vw, 13px)" }}>Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Your message"
                  required
                  style={{ resize: "vertical", minHeight: 120, fontSize: "clamp(13px, 2.5vw, 15px)" }}
                />
              </div>
              <button
                type="submit"
                className="btn-primary"
                style={{ border: "none", cursor: "pointer", marginTop: 8 }}
              >
                Send Message →
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
