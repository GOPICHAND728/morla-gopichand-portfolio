import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const { contact } = portfolioData;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [statusText, setStatusText] = useState('');

  const validate = () => {
    const next = {};
    if (!name.trim()) {
      next.name = 'Please enter your name.';
    }
    if (!email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(email.trim())) {
      next.email = 'Please enter a valid email address (for example, name@example.com).';
    }
    if (!message.trim()) {
      next.message = 'Please enter a message.';
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus('idle');
      setStatusText('');
      return;
    }

    setStatus('submitting');
    const payload = {
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    };

    try {
      const djangoRes = await fetch(contact.djangoApiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (djangoRes.ok) {
        setStatus('sent');
        setStatusText('Thank you! Your message has been saved and received.');
        setName('');
        setEmail('');
        setMessage('');
        return;
      }
    } catch {
      // Django API unavailable (e.g. static deployment); fall through to Formspree or mailto.
    }

    if (contact.formspreeEndpoint) {
      try {
        const res = await fetch(contact.formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          setStatus('sent');
          setStatusText('Thank you! Your message has been sent.');
          setName('');
          setEmail('');
          setMessage('');
          return;
        }
      } catch {
        // Fall through to mailto.
      }
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${payload.name}`);
    const body = encodeURIComponent(`From: ${payload.name} (${payload.email})\n\n${payload.message}`);
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setStatus('sent');
    setStatusText(`Opening your email client to message ${contact.email}.`);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">Contact</h2>
        <p className="section-subtitle">{contact.subtitle}</p>

        <div className="contact-grid">
          <div className="contact-info-list">
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-card"
            >
              <span className="contact-info-label">LINKEDIN</span>
              <span className="contact-info-value">{contact.linkedinDisplay}</span>
            </a>

            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-card"
            >
              <span className="contact-info-label">GITHUB</span>
              <span className="contact-info-value">{contact.githubDisplay}</span>
            </a>

            <a href={`mailto:${contact.email}`} className="contact-info-card">
              <span className="contact-info-label">EMAIL</span>
              <span className="contact-info-value">{contact.email}</span>
            </a>

            <a href={`tel:${contact.phone.replace(/\s+/g, '')}`} className="contact-info-card">
              <span className="contact-info-label">PHONE</span>
              <span className="contact-info-value">{contact.phone}</span>
            </a>

            <div className="contact-info-card">
              <span className="contact-info-label">LOCATION</span>
              <span className="contact-info-value">{contact.location}</span>
            </div>
          </div>

          <form className="contact-form-card" onSubmit={handleSubmit} noValidate>
            <h3 className="form-title">Send a message</h3>

            <div className="form-field">
              <label htmlFor="contact-name" className="form-label">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                className={`form-input ${errors.name ? 'input-error' : ''}`}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="Your full name"
                required
              />
              {errors.name && <p className="field-error">{errors.name}</p>}
            </div>

            <div className="form-field">
              <label htmlFor="contact-email" className="form-label">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                className={`form-input ${errors.email ? 'input-error' : ''}`}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="you@example.com"
                required
              />
              {errors.email && <p className="field-error">{errors.email}</p>}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message" className="form-label">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                className={`form-input form-textarea ${errors.message ? 'input-error' : ''}`}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Write your message..."
                required
              />
              {errors.message && <p className="field-error">{errors.message}</p>}
            </div>

            <button
              type="submit"
              className="btn-primary form-submit-btn"
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>

            {statusText && (
              <p className={`form-status ${status === 'error' ? 'status-error' : 'status-success'}`}>
                {statusText}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
