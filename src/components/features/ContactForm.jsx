import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { site } from '../../data/content.js';
const { VITE_EMAILJS_SERVICE_ID: service, VITE_EMAILJS_TEMPLATE_ID: template, VITE_EMAILJS_PUBLIC_KEY: publicKey } = import.meta.env;
export default function ContactForm() {
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    if (!service || !template || !publicKey) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + values.from_name)}&body=${encodeURIComponent(values.message + '\n\nReply to: ' + values.reply_to)}`;
      setStatus('Your email app should open. Send the message there.');
      return;
    }
    setBusy(true); setStatus('');
    try { await emailjs.send(service, template, values, { publicKey }); form.reset(); setStatus('Message sent. Thank you!'); }
    catch { setStatus('Could not send. Please try again or use the email link above.'); }
    finally { setBusy(false); }
  }
  return <form className="contact-form flex flex-col gap-3" onSubmit={submit}>
    <label>Name<input name="from_name" required maxLength={100} autoComplete="name" /></label>
    <label>Email<input name="reply_to" type="email" required maxLength={254} autoComplete="email" /></label>
    <label>Message<textarea name="message" required maxLength={3000} rows={5} /></label>
    <button className="pill" disabled={busy}>{busy ? 'Sending…' : service && template && publicKey ? 'Send message' : 'Open email app'}</button>
    <p role="status">{status}</p>
  </form>;
}
