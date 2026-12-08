import { useState } from 'react';
import { sendContactMessage } from '../services/portfolioApi.js';

export default function ContactForm() {
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    if (sending) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = fields.get('name').trim();
    const email = fields.get('email').trim();
    const phone = fields.get('phone').trim();
    const digits = phone.replace(/\D/g, '');
    const message = fields.get('message').trim();

    if (!name || !message || !/^\+?[0-9 ().-]+$/.test(phone) || !/^\d{7,15}$/.test(digits)) {
      setFeedback({ error: true, message: 'Enter your name, a valid phone number, and a message.' });
      return;
    }

    setSending(true);
    setFeedback(null);
    try {
      await sendContactMessage({ name, email, phone, message });
      form.reset();
      setFeedback({ error: false, message: 'Your message was sent.' });
    } catch {
      setFeedback({ error: true, message: 'Your message could not be sent. Please try again.' });
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} aria-label="Send a message" aria-busy={sending}>
      <div className="contact-fields">
        <label>Name<input name="name" autoComplete="name" maxLength={100} required /></label>
        <label>Email<input type="email" name="email" autoComplete="email" maxLength={254} required /></label>
      </div>
      <label>Phone number<input type="tel" name="phone" autoComplete="tel" maxLength={32} required /></label>
      <label>Message<textarea name="message" rows={4} maxLength={5000} required /></label>
      <button type="submit" className="button button-primary" disabled={sending}>{sending ? 'Sending…' : 'Send message'}</button>
      {feedback && <p className="form-feedback" role={feedback.error ? 'alert' : 'status'}>{feedback.message}</p>}
    </form>
  );
}
