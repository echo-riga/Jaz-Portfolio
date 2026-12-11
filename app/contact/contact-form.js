'use client';

import { useState } from 'react';
import { contactEmail } from './contact-config';

export default function ContactForm({ selectedPlan = '', inquiryTopic = '', planNames }) {
  const topic = selectedPlan || inquiryTopic;
  const [message, setMessage] = useState(topic ? `I’d like to learn more about ${topic}.` : '');
  const [status, setStatus] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (!contactEmail) return;
    const fields = new FormData(event.currentTarget);
    const body = [
      `Name: ${fields.get('name').trim()}`,
      `Email: ${fields.get('email').trim()}`,
      `Phone: ${fields.get('phone').trim() || 'Not provided'}`,
      `Plan: ${fields.get('plan') || 'General inquiry'}`,
      '',
      fields.get('message').trim(),
    ].join('\n');
    const subject = fields.get('subject').trim();
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus('Your email app will open with your inquiry. Review it and press Send there. Your message stays here if you need to try again.');
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} aria-labelledby="contact-form-title">
      <h2 id="contact-form-title">Let’s start a conversation.</h2>
      <div className="contact-field-pair">
        <div className="contact-field">
          <label htmlFor="contact-name">Full name <span aria-hidden="true">*</span></label>
          <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Your full name" required maxLength={100} pattern=".*\S.*" />
        </div>
        <div className="contact-field">
          <label htmlFor="contact-email">Email address <span aria-hidden="true">*</span></label>
          <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
        </div>
      </div>
      <div className="contact-field-pair">
        <div className="contact-field">
          <label htmlFor="contact-phone">Phone number <span className="contact-optional">Optional</span></label>
          <input id="contact-phone" name="phone" type="tel" autoComplete="tel" placeholder="Your contact number" maxLength={30} />
        </div>
        <div className="contact-field">
          <label htmlFor="contact-plan">Plan of interest <span className="contact-optional">Optional</span></label>
          <select id="contact-plan" name="plan" defaultValue={selectedPlan}>
            <option value="">General inquiry</option>
            {planNames.map(name => <option value={name} key={name}>{name}</option>)}
          </select>
        </div>
      </div>
      <div className="contact-field">
        <label htmlFor="contact-subject">Subject <span aria-hidden="true">*</span></label>
        <input id="contact-subject" name="subject" type="text" placeholder="What would you like to discuss?" defaultValue={topic ? `Inquiry about ${topic}` : ''} required maxLength={160} pattern=".*\S.*" />
      </div>
      <div className="contact-field">
        <div className="contact-message-label"><label htmlFor="contact-message">Message <span aria-hidden="true">*</span></label><span id="message-count">{message.length.toLocaleString()} / 2,000</span></div>
        <textarea id="contact-message" name="message" rows={5} placeholder="Tell me about your question, your goals, or the plan you’d like to understand." value={message} onChange={event => setMessage(event.target.value)} required maxLength={2000} aria-describedby="message-count" />
      </div>
      <div className="contact-form-footer">
        <button className="button" type="submit" disabled={!contactEmail || !message.trim()}>Prepare email inquiry <span aria-hidden="true">↗</span></button>
        <p className="contact-form-note">{contactEmail ? 'Opens your email app with your message ready to review and send.' : 'This form is being set up. Please use the direct contact link for now.'}</p>
      </div>
      {status && <p className="contact-form-status" role="status">{status}</p>}
    </form>
  );
}
