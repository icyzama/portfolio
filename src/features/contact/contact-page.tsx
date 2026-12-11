"use client";

import { useEffect, useRef, useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { profile } from "@/content/profile";

export function ContactPage() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [topic, setTopic] = useState("");
  const inFlight = useRef(false);
  const successDialog = useRef<HTMLDialogElement>(null);
  const sendingDialog = useRef<HTMLDialogElement>(null);
  const submitButton = useRef<HTMLButtonElement>(null);
  const [replyEmail, setReplyEmail] = useState("");
  useEffect(() => {
    if (failed && !sending) submitButton.current?.focus({ preventScroll: true });
  }, [failed, sending]);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    inFlight.current = true;
    setSending(true);
    setFailed(false);
    setStatus("");
    try {
      sendingDialog.current?.showModal();
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
        signal: AbortSignal.timeout(45_000),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Your message could not be sent. Please try again.");
      setReplyEmail(String(data.get("email") ?? "").trim());
      form.reset();
      setTopic("");
      sendingDialog.current?.close();
      successDialog.current?.showModal();
    } catch (error) {
      setFailed(true);
      setStatus(error instanceof Error && error.name === "Error" ? error.message : "Could not connect to send your message. Please try again or use the email link on this page.");
    } finally {
      inFlight.current = false;
      setSending(false);
      sendingDialog.current?.close();
    }
  }
  return (
    <>
      <PageHeader title="Contact" description="Send me a message about a role, a freelance project, or a collaboration." />
      <div className="contact-grid wrap">
        <form className="contact-form" onSubmit={submit} aria-busy={sending}>
          <fieldset disabled={sending}>
            <legend className="sr-only">Your message details</legend>
            <div className="form-pair">
              <label>
                Name
                <input name="name" autoComplete="name" required maxLength={100} />
              </label>
              <label>
                Email
                <input name="email" type="email" autoComplete="email" required maxLength={254} />
              </label>
            </div>
            <div className="form-pair">
              <label>
                Reason for contacting
                <select name="topic" value={topic} onChange={(event) => setTopic(event.target.value)} required>
                  <option value="" disabled>Select a reason</option>
                  <option value="job">Job or internship</option>
                  <option value="project">Freelance project</option>
                  <option value="collaboration">Collaboration</option>
                  <option value="general">General question</option>
                </select>
              </label>
              <label>
                Organization (optional)
                <input name="organization" maxLength={120} autoComplete="organization" />
              </label>
            </div>
            {topic === "project" && (
              <label>
                Project timeline (optional)
                <select name="timeline" defaultValue="">
                  <option value="">Select a timeline</option>
                  <option value="asap">As soon as possible</option>
                  <option value="within-month">Within a month</option>
                  <option value="one-to-three-months">1–3 months</option>
                  <option value="flexible">Flexible or still planning</option>
                </select>
              </label>
            )}
            <label>
              Message
              <textarea name="message" required maxLength={5000} rows={6} />
            </label>
          </fieldset>
          <button ref={submitButton} type="submit" className="btn" disabled={sending}>
            {sending ? "Sending…" : "Send message"}
          </button>
          <p className="form-status" role={failed ? "alert" : "status"} aria-live="polite">
            {status}
          </p>
        </form>
        <aside aria-label="Contact details">
          <dl className="contact-details">
            <div><dt>Email</dt><dd><a className="text-link" href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>
            <div><dt>LinkedIn</dt><dd><a className="text-link" href={profile.linkedin}>linkedin.com/in/reynaldquijano</a></dd></div>
            <div><dt>GitHub</dt><dd><a className="text-link" href={profile.github}>github.com/icyzama</a></dd></div>
            <div><dt>Location</dt><dd>Manila, Philippines</dd></div>
            <div><dt>Response time</dt><dd>Usually within 24 hours</dd></div>
          </dl>
        </aside>
      </div>
      <dialog ref={sendingDialog} className="dialog" aria-labelledby="contact-sending-title" aria-describedby="contact-sending-description" tabIndex={-1}>
        <div className="spinner" aria-hidden="true" />
        <h2 id="contact-sending-title">Sending message</h2>
        <p id="contact-sending-description" role="status">Please wait while your message is sent.</p>
      </dialog>
      <dialog
        ref={successDialog}
        className="dialog"
        aria-labelledby="contact-success-title"
        aria-describedby="contact-success-description"
        onClose={() => submitButton.current?.focus({ preventScroll: true })}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) successDialog.current?.close();
        }}
      >
        <h2 id="contact-success-title">Message sent</h2>
        <p id="contact-success-description">Thank you for reaching out. I’ll reply to <strong>{replyEmail}</strong>.</p>
        <button type="button" className="btn" autoFocus onClick={() => successDialog.current?.close()}>Close</button>
      </dialog>
    </>
  );
}
