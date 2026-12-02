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
  return <div className="flex flex-col items-center gap-6">

    <p className="text-xl text-center">
      Feel free to connect with me!
    </p>

    <div className="flex flex-wrap justify-center gap-4">

      <a className="pill"
         href="mailto:dwd@gmail.com">
        Email
      </a>

      <a className="pill"
         href="https://www.linkedin.com/in/sad/"
         target="_blank"
         rel="noopener noreferrer">
        LinkedIn
      </a>

      <a className="pill"
         href="https://github.com/ds"
         target="_blank"
         rel="noopener noreferrer">
        GitHub
      </a>

    </div>
  </div>;
}
