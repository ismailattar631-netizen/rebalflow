"use client";

import { useState } from "react";

export default function ContactForm({ email }) {
  const [status, setStatus] = useState("idle");

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (data._honey) return;
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          brand: data.brand,
          message: data.message,
          _subject: `New Rebalflow enquiry from ${data.name}`,
          _replyto: data.email,
          _template: "table",
          _captcha: "false",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && String(json.success) === "true") {
        setStatus("sent");
        form.reset();
        if (typeof window !== "undefined" && typeof window.gtag === "function") {
          window.gtag("event", "generate_lead", { form_name: "contact" });
        }
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="form-msg ok" role="status">
        ✓ Thanks! Your request has been sent. We’ll get back to you soon.
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <input name="name" placeholder="Your name" required aria-label="Your name" />
      <input name="email" type="email" placeholder="Work email" required aria-label="Work email" />
      <input name="brand" placeholder="Brand / product link" aria-label="Brand or product link" />
      <textarea name="message" rows={4} required placeholder="What do you need? (e.g. 5 UGC ads for TikTok)" aria-label="Message" />
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <button type="submit" className="btn btn-primary btn-block" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send request"}
      </button>
      {status === "error" && (
        <p className="form-msg err" role="alert">
          Something went wrong. Please email us at <a href={`mailto:${email}`}>{email}</a>.
        </p>
      )}
    </form>
  );
}
