'use client';

import { useState } from 'react';
import { Button, Select, TextArea, TextField, Theme } from '@radix-ui/themes';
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
      `Plan: ${fields.get('plan') === 'general' ? 'General inquiry' : fields.get('plan') || 'General inquiry'}`,
      '',
      fields.get('message').trim(),
    ].join('\n');
    const subject = fields.get('subject').trim();
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus('Your email app will open with your inquiry. Review it and press Send there. Your message stays here if you need to try again.');
  }

  return (
    <Theme asChild accentColor="crimson" radius="medium" appearance="light">
    <form className="contact-form contact-controls" onSubmit={handleSubmit} aria-labelledby="contact-form-title">
      <h2 id="contact-form-title">Let’s start a conversation.</h2>
      <div className="contact-field-pair">
        <div className="contact-field">
          <label htmlFor="contact-name">Full name <span aria-hidden="true">*</span></label>
          <TextField.Root size="3" id="contact-name" name="name" type="text" autoComplete="name" placeholder="Your full name" required maxLength={100} pattern=".*\S.*" />
        </div>
        <div className="contact-field">
          <label htmlFor="contact-email">Email address <span aria-hidden="true">*</span></label>
          <TextField.Root size="3" id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
        </div>
      </div>
      <div className="contact-field-pair">
        <div className="contact-field">
          <label htmlFor="contact-phone">Phone number</label>
          <TextField.Root size="3" id="contact-phone" name="phone" type="tel" autoComplete="tel" placeholder="Your contact number" maxLength={30} />
        </div>
        <div className="contact-field">
          <label htmlFor="contact-plan">Plan of interest</label>
          <Select.Root name="plan" size="3" defaultValue={selectedPlan || 'general'}>
            <Select.Trigger id="contact-plan" className="contact-select" aria-label="Plan of interest" />
            <Select.Content position="popper" className="contact-select-menu">
              <Select.Item value="general">General inquiry</Select.Item>
              {planNames.map(name => <Select.Item value={name} key={name}>{name}</Select.Item>)}
            </Select.Content>
          </Select.Root>
        </div>
      </div>
      <div className="contact-field">
        <label htmlFor="contact-subject">Subject <span aria-hidden="true">*</span></label>
        <TextField.Root size="3" id="contact-subject" name="subject" type="text" placeholder="What would you like to discuss?" defaultValue={topic ? `Inquiry about ${topic}` : ''} required maxLength={160} pattern=".*\S.*" />
      </div>
      <div className="contact-field">
        <div className="contact-message-label"><label htmlFor="contact-message">Message <span aria-hidden="true">*</span></label><span id="message-count">{message.length.toLocaleString()} / 2,000</span></div>
        <TextArea size="3" id="contact-message" name="message" rows={5} placeholder="Tell me about your question, your goals, or the plan you’d like to understand." value={message} onChange={event => setMessage(event.target.value)} required maxLength={2000} aria-describedby="message-count" />
      </div>
      <div className="contact-form-footer">
        <Button size="3" className="button" type="submit" disabled={!contactEmail || !message.trim()}>Prepare email inquiry <span aria-hidden="true">↗</span></Button>
        <p className="contact-form-note">{contactEmail ? 'Opens your email app with your message ready to review and send.' : inquiryTopic === 'Careers and mentorship' ? 'Message submission will be available once contact details are added.' : 'This form is being set up. Please use the direct contact link for now.'}</p>
      </div>
      {status && <p className="contact-form-status" role="status">{status}</p>}
    </form>
    </Theme>
  );
}
