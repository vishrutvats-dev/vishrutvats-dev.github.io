'use client';

import type { SubmitEvent } from 'react';
import { portfolio } from '@/data/portfolio';

export function Contact() {
  // A static site has no server, so the form hands the message to the visitor's email app
  function openEmail(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const who = String(form.get('who')).trim(), message = String(form.get('msg')).trim();
    const subject = encodeURIComponent(`Portfolio message from ${who}`);
    const body = encodeURIComponent(`${message}\n\n${who}`);
    window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="wrap contact">
      <h2>Contact</h2>
      <p>Have a question or want to work together? Write it here and your email app will open with the message ready to send.</p>
      <form onSubmit={openEmail}>
        <label htmlFor="who">Name</label>
        <input id="who" name="who" autoComplete="name" required />
        <label htmlFor="msg">Message</label>
        <textarea id="msg" name="msg" rows={5} required />
        <button className="btn">Open in email</button>
      </form>
    </section>
  );
}
