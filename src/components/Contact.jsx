import { useState } from 'react';
import { Mail, Copy, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Contact({ onCopyEmail, onShowToast }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      onShowToast('Please fill out all fields.');
      return;
    }

    const subject = encodeURIComponent(`MLE / Research Opportunity from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    onShowToast('Opening default email client...');
    setTimeout(() => {
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    }, 500);
  };

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div className="section-header">
          <div className="section-eyebrow">Collaborate</div>
          <h2>
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="section-subtitle">
            Reach out for Machine Learning Engineer (MLE), Student Researcher roles, or technical collaborations.
          </p>
        </div>

        <div className="contact-grid">
          <div className="glass-card contact-info-card">
            <h3>Connect with Partha</h3>
            <p style={{ marginTop: '0.75rem', color: 'var(--text-muted)' }}>
              Actively seeking Machine Learning Engineer (MLE) and Student Researcher opportunities.
            </p>

            <div className="contact-methods">
              <div className="c-method-item">
                <div className="c-icon-box">
                  <Mail size={19} />
                </div>
                <div>
                  <span className="c-lbl">Direct Email</span>
                  <a href={`mailto:${PROFILE.email}`} className="c-val">
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="c-method-item">
                <div className="c-icon-box">
                  <img
                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                    alt="GitHub"
                    style={{ width: 19, height: 19 }}
                  />
                </div>
                <div>
                  <span className="c-lbl">GitHub</span>
                  <a href="https://github.com/ipartzix" target="_blank" rel="noreferrer" className="c-val">
                    github.com/ipartzix
                  </a>
                </div>
              </div>

              <div className="c-method-item">
                <div className="c-icon-box">
                  <img
                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
                    alt="LinkedIn"
                    style={{ width: 19, height: 19 }}
                  />
                </div>
                <div>
                  <span className="c-lbl">LinkedIn</span>
                  <a href="https://www.linkedin.com/in/ipartzix" target="_blank" rel="noreferrer" className="c-val">
                    linkedin.com/in/ipartzix
                  </a>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="btn outline"
              onClick={onCopyEmail}
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <Copy size={16} />
              <span>Copy Email Address</span>
            </button>
          </div>

          <div className="glass-card contact-form-card">
            <form onSubmit={handleSubmit}>
              <h3>Send a message</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.35rem' }}>
                Direct dispatch to your default mail client.
              </p>

              <div className="form-group">
                <label htmlFor="c-name">Your Name</label>
                <input
                  id="c-name"
                  className="form-control"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Hiring Manager"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="c-email">Your Email</label>
                <input
                  id="c-email"
                  className="form-control"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. recruiter@company.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="c-message">Message</label>
                <textarea
                  id="c-message"
                  className="form-control"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi Partha, I reviewed your Banking Intent Intelligence project and resume. We would love to discuss an MLE role..."
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: '0.85rem' }}>
                <button className="btn primary" type="submit" style={{ flex: 1, justifyContent: 'center' }}>
                  <span>Send Message</span>
                  <Send size={15} />
                </button>
                <button
                  className="btn outline"
                  type="button"
                  onClick={() => {
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
