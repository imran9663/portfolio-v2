import { useState } from "react";
import { profile } from "../data/portfolio";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "Job Opportunity", message: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    setForm({ name: "", email: "", subject: "Job Opportunity", message: "" });
    setToast(true);
    setTimeout(() => setToast(false), 4000);
  };

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    if (errors[field]) setErrors({ ...errors, [field]: undefined });
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <p className="section-label">06. Contact</p>
        <h2 className="section-title">
          Let's Build Something <span className="gradient-text">Together</span>
        </h2>

        <div className="contact-grid">
          {/* Left */}
          <div className="contact-left">
            <div className="avail-badge">
              <span className="avail-dot" />
              <span>Available for hire</span>
            </div>

            <p className="contact-message">
              I'm currently open to full-time opportunities and freelance projects.
              If you have a role or project that matches my stack — React, Node.js,
              MongoDB, or React Native — I'd love to hear from you.
            </p>

            <div className="contact-direct">
              <a href={`mailto:${profile.email}`} className="contact-email">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                {profile.email}
              </a>
            </div>

            <div className="contact-links">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link-btn btn btn-ghost">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.68 1.68 0 0 0-1.68 1.69c0 .93.75 1.68 1.68 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                </svg>
                LinkedIn
              </a>
            </div>
            {/* <div className="contact-links">
              <div className="badge-base LI-profile-badge" data-locale="en_US" data-size="medium" data-theme="dark" data-type="VERTICAL" data-vanity="imranpashai" data-version="v1"><a className="badge-base__link LI-simple-link" href="https://in.linkedin.com/in/imranpashai?trk=profile-badge">Imran Pasha I</a></div>
            </div> */}
          </div>

          {/* Right — Form */}
          <form className="contact-form glass-card" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className={`form-field ${errors.name ? "error" : ""}`}>
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={form.name}
                  onChange={handleChange("name")}
                  placeholder="Your full name"
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className={`form-field ${errors.email ? "error" : ""}`}>
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-input"
                  value={form.email}
                  onChange={handleChange("email")}
                  placeholder="your@email.com"
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>
            </div>

            <div className="form-field">
              <label className="form-label">Subject</label>
              <select
                className="form-input form-select"
                value={form.subject}
                onChange={handleChange("subject")}
              >
                <option>Job Opportunity</option>
                <option>Freelance Project</option>
                <option>Collaboration</option>
                <option>Other</option>
              </select>
            </div>

            <div className={`form-field ${errors.message ? "error" : ""}`}>
              <label className="form-label">Message</label>
              <textarea
                className="form-input form-textarea"
                value={form.message}
                onChange={handleChange("message")}
                placeholder="Tell me about your project or opportunity..."
                rows={5}
              />
              {errors.message && <span className="form-error">{errors.message}</span>}
            </div>

            <button type="submit" className="btn btn-primary form-submit" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner" />
                  Sending...
                </>
              ) : (
                "Send Message →"
              )}
            </button>
          </form>
        </div>

        {/* Footer note */}
        <div className="contact-footer">
          <p>Designed & built by <span className="gradient-text">Imran Pasha</span> — Mysuru, Karnataka 🇮🇳</p>
        </div>
      </div>

      {/* Toast */}
      <div className={`toast glass-card ${toast ? "show" : ""}`}>
        <span className="toast-icon">✓</span>
        <div>
          <div className="toast-title">Message sent!</div>
          <div className="toast-sub">I'll get back to you shortly.</div>
        </div>
      </div>
    </section>
  );
}
