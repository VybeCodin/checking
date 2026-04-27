'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const newErrors = {};

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const message = form.message.value.trim();

    if (!name) newErrors.name = 'Please enter your name.';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      newErrors.email = 'Please enter your email.';
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (phone && !/^[\d\s\-+()]{7,}$/.test(phone)) {
      newErrors.phone = 'Please enter a valid phone number.';
    }

    if (!message) newErrors.message = 'Please enter your message.';

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setShowSuccess(true);
      form.reset();
      setTimeout(() => setShowSuccess(false), 5000);
    }
  };

  return (
    <div className="contact-form fade-in visible">
      <h2>Send us a message</h2>
      <p style={{ color: '#425466', marginBottom: '2rem', fontSize: '0.95rem' }}>
        Fill out the form below and we&apos;ll get back to you within 24 hours.
      </p>
      <form onSubmit={handleSubmit} noValidate>
        <div className={`form-group${errors.name ? ' error' : ''}`}>
          <label htmlFor="name">Full Name *</label>
          <input type="text" id="name" name="name" placeholder="John Doe" />
          {errors.name && <div className="error-msg" style={{ display: 'block' }}>{errors.name}</div>}
        </div>
        <div className={`form-group${errors.email ? ' error' : ''}`}>
          <label htmlFor="email">Email Address *</label>
          <input type="email" id="email" name="email" placeholder="john@example.com" />
          {errors.email && <div className="error-msg" style={{ display: 'block' }}>{errors.email}</div>}
        </div>
        <div className={`form-group${errors.phone ? ' error' : ''}`}>
          <label htmlFor="phone">Phone Number</label>
          <input type="tel" id="phone" name="phone" placeholder="(555) 123-4567" />
          {errors.phone && <div className="error-msg" style={{ display: 'block' }}>{errors.phone}</div>}
        </div>
        <div className={`form-group${errors.message ? ' error' : ''}`}>
          <label htmlFor="message">Message *</label>
          <textarea id="message" name="message" placeholder="Tell us about your project..."></textarea>
          {errors.message && <div className="error-msg" style={{ display: 'block' }}>{errors.message}</div>}
        </div>
        <button type="submit" className="btn btn-primary btn-arrow" style={{ width: '100%', justifyContent: 'center' }}>
          Send Message
        </button>
      </form>
      {showSuccess && (
        <div className="form-success" style={{ display: 'block' }}>
          Thank you! Your message has been sent. We&apos;ll be in touch soon.
        </div>
      )}
    </div>
  );
}
