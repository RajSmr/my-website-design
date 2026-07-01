import React, { useState } from 'react';
import { enquiryAPI } from '../utils/api';
import './Contact.css';

const BUDGET_OPTIONS = [
  { value: '', label: 'Select budget range' },
  { value: 'under_5l', label: 'Under ₹5 Lakhs' },
  { value: '5l_10l', label: '₹5 – 10 Lakhs' },
  { value: '10l_25l', label: '₹10 – 25 Lakhs' },
  { value: 'above_25l', label: 'Above ₹25 Lakhs' },
];

const PROJECT_TYPES = [
  'Residential – Full Home',
  'Residential – Single Room',
  'Commercial Office',
  'Retail / Showroom',
  'Hospitality',
  'Renovation',
  'Consultation Only',
];

const INITIAL = {
  name: '', email: '', phone: '', message: '',
  project_type: '', budget_range: '', location: ''
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');
    try {
      await enquiryAPI.submit(form);
      setStatus('success');
      setForm(INITIAL);
    } catch (err) {
      setStatus('error');
      const data = err.response?.data;
      if (data) {
        const msgs = Object.values(data).flat().join(' ');
        setErrorMsg(msgs || 'Something went wrong. Please try again.');
      } else {
        setErrorMsg('Network error. Please check your connection.');
      }
    }
  };

  return (
    <main className="contact-page">
      <div className="contact-hero container">
        <span className="eyebrow">Get in Touch</span>
        <h1 className="display-lg">Start Your Project</h1>
        <p>Share your vision. We'll respond within 24 hours with a personalised approach.</p>
      </div>

      <div className="container contact-body">
        {/* Form */}
        <div className="contact-form-wrap">
          {status === 'success' ? (
            <div className="success-message">
              <div className="success-icon">✓</div>
              <h3>Message Received</h3>
              <p>Thank you for reaching out. Our team will be in touch within 24 hours to discuss your project.</p>
              <button className="btn-ghost" onClick={() => setStatus('idle')}>
                <span>Send Another Enquiry</span>
                <span className="arrow">→</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="enquiry-form">
              <h2>Project Enquiry</h2>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text" id="name" name="name"
                    value={form.name} onChange={handleChange}
                    required placeholder="Your name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email" id="email" name="email"
                    value={form.email} onChange={handleChange}
                    required placeholder="your@email.com"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel" id="phone" name="phone"
                    value={form.phone} onChange={handleChange}
                    required placeholder="+91 00000 00000"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="location">Project Location</label>
                  <input
                    type="text" id="location" name="location"
                    value={form.location} onChange={handleChange}
                    placeholder="City, State"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="project_type">Project Type</label>
                  <select id="project_type" name="project_type" value={form.project_type} onChange={handleChange}>
                    <option value="">Select project type</option>
                    {PROJECT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="budget_range">Budget Range</label>
                  <select id="budget_range" name="budget_range" value={form.budget_range} onChange={handleChange}>
                    {BUDGET_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group full">
                <label htmlFor="message">Tell Us About Your Project *</label>
                <textarea
                  id="message" name="message"
                  value={form.message} onChange={handleChange}
                  required rows={5}
                  placeholder="Describe your space, your vision, what you're hoping to achieve..."
                />
              </div>
              {status === 'error' && (
                <div className="form-error">{errorMsg}</div>
              )}
              <button
                type="submit"
                className="btn-primary submit-btn"
                disabled={status === 'loading'}
              >
                <span>{status === 'loading' ? 'Sending…' : 'Send Enquiry'}</span>
                {status !== 'loading' && (
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Info */}
        <div className="contact-info">
          <div className="info-block">
            <span className="eyebrow">Studio</span>
            <p>My Website Design<br />Madurai, Tamil Nadu<br />India – 625001</p>
          </div>
          <div className="info-block">
            <span className="eyebrow">Email</span>
            <a href="mailto:hello@mywebsitedesign.in">hello@mywebsitedesign.in</a>
          </div>
          <div className="info-block">
            <span className="eyebrow">Phone</span>
            <a href="tel:+919000000000">+91 90000 00000</a>
            <p className="sub">Available Mon – Sat, 10am – 7pm</p>
          </div>
          <div className="info-block">
            <span className="eyebrow">Response Time</span>
            <p>We reply to all enquiries within 24 hours.</p>
          </div>
          <div className="info-block social-block">
            <span className="eyebrow">Follow Our Work</span>
            <div className="contact-social">
              <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
