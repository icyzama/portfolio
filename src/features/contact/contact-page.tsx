"use client";

import { useEffect, useRef, useState } from "react";
import { Asset } from "@/components/ui/design";
import { profile } from "@/content/profile";
import successStyles from "./contact-success.module.css";
import pageStyles from "@/components/ui/page-system.module.css";
import styles from "./contact-page.module.css";

const topics = [
  ["job", "Job or internship"],
  ["project", "Freelance project"],
  ["collaboration", "Collaboration"],
  ["general", "General question"],
];

export function ContactPage() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [topic, setTopic] = useState("");
  const [copied, setCopied] = useState(false);
  const [draftEmail, setDraftEmail] = useState("");
  const inFlight = useRef(false);
  const successDialog = useRef<HTMLDialogElement>(null);
  const sendingDialog = useRef<HTMLDialogElement>(null);
  const submitButton = useRef<HTMLButtonElement>(null);
  const [replyEmail, setReplyEmail] = useState("");
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      // Copying can be blocked. The email address stays visible and selectable.
    }
  }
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
      const draft = `${data.get("message") ?? ""}\n\n${data.get("name") ?? ""}`;
      setDraftEmail(`mailto:${profile.email}?subject=${encodeURIComponent("Message from your portfolio")}&body=${encodeURIComponent(draft)}`);
      setFailed(true);
      setStatus(error instanceof Error && error.name === "Error" ? error.message : "Could not connect to send your message. Please try again or use the email link above.");
    } finally {
      inFlight.current = false;
      setSending(false);
      sendingDialog.current?.close();
    }
  }
  return (
    <div className={`${pageStyles.surface} ${styles.surface} focus-sections`}>
      <section className={`${styles.stage} screen-panel`} aria-labelledby="contact-title">
        <div className={styles.intro}>
          <p className={styles.eyebrow}>04 / CONTACT</p>
          <h1 id="contact-title">LET’S <span>TALK.</span></h1>
          <p className={styles.lead}>Hiring, building something, or just curious? Send me a message.</p>
          <p className={styles.open}><i aria-hidden="true" />Open to web, AI, and DevOps roles</p>
          <ul className={styles.channels}>
            <li>
              <a href={`mailto:${profile.email}`}>
                <Asset src="/skills/contact-gmail.svg" width={24} height={18} />
                <span>{profile.email}</span>
              </a>
              <button type="button" onClick={copyEmail} data-copied={copied} aria-label="Copy email address">
                <span aria-live="polite">{copied ? "COPIED ✓" : "COPY"}</span>
              </button>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Asset src="/skills/contact-linkedin.svg" width={24} />
                <span>LinkedIn</span><b aria-hidden="true">↗</b>
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Asset src="/skills/contact-github.svg" width={24} />
                <span>GitHub</span><b aria-hidden="true">↗</b>
              </a>
            </li>
          </ul>
        </div>
        <form className={styles.window} onSubmit={submit} aria-busy={sending} aria-labelledby="contact-form-title">
          <div className={styles.bar}>
            <h2 id="contact-form-title">NEW MESSAGE</h2>
            <span className={styles.dots} aria-hidden="true"><i /><i /><i /></span>
          </div>
          <fieldset className={styles.fields} disabled={sending}>
            <p className={styles.row}><span className={styles.label}>To</span><span className={styles.recipient}>{profile.name}</span></p>
            <label className={styles.row}>
              <span className={styles.label}>Name</span>
              <input name="name" placeholder="Your name" autoComplete="name" required maxLength={100} />
            </label>
            <label className={styles.row}>
              <span className={styles.label}>Email</span>
              <input name="email" type="email" placeholder="you@email.com" autoComplete="email" required maxLength={254} />
            </label>
            <label className={styles.row}>
              <span className={styles.label}>Company</span>
              <input name="organization" placeholder="Optional" maxLength={120} autoComplete="organization" />
            </label>
            <div className={styles.row} role="radiogroup" aria-labelledby="contact-topic-label">
              <span className={styles.label} id="contact-topic-label">About</span>
              <div className={styles.topics}>
                {topics.map(([value, label]) => (
                  <label key={value}>
                    <input type="radio" name="topic" value={value} checked={topic === value} onChange={() => setTopic(value)} required />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </div>
            {topic === "project" && (
              <label className={styles.row}>
                <span className={styles.label}>Timeline</span>
                <select name="timeline" defaultValue="">
                  <option value="">Optional</option>
                  <option value="asap">As soon as possible</option>
                  <option value="within-month">Within a month</option>
                  <option value="one-to-three-months">1–3 months</option>
                  <option value="flexible">Flexible / still planning</option>
                </select>
              </label>
            )}
            <label className={styles.body}>
              <span className="sr-only">Your message</span>
              <textarea name="message" placeholder="Hi Reynald, …" required maxLength={5000} rows={6} />
            </label>
          </fieldset>
          <div className={styles.footer}>
            <button ref={submitButton} type="submit" className="action action-yellow" disabled={sending}>
              {sending ? "SENDING…" : "SEND MESSAGE →"}
            </button>
            <p>I usually reply within 24 hours.</p>
          </div>
          <div className={styles.status} role={failed ? "alert" : "status"} aria-live="polite">
            {status && <p>{status}</p>}
            {failed && <a href={draftEmail}>Send it as an email instead →</a>}
          </div>
        </form>
      </section>
      <dialog
        ref={sendingDialog}
        className={successStyles.dialog}
        aria-labelledby="contact-sending-title"
        aria-describedby="contact-sending-description"
        tabIndex={-1}
      >
        <div className={successStyles.spinner} aria-hidden="true" />
        <h2 id="contact-sending-title">SENDING MESSAGE.</h2>
        <p id="contact-sending-description" role="status">Please wait while your message is sent.</p>
      </dialog>
      <dialog
        ref={successDialog}
        className={successStyles.dialog}
        aria-labelledby="contact-success-title"
        aria-describedby="contact-success-description"
        onClose={() => submitButton.current?.focus({ preventScroll: true })}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) successDialog.current?.close();
        }}
      >
        <div className={successStyles.icon} aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m5 12 4 4L19 6" /></svg>
        </div>
        <h2 id="contact-success-title">MESSAGE SENT.</h2>
        <p id="contact-success-description">Thanks for reaching out! I’ll get back to you by email at <strong className={successStyles.email}>{replyEmail}</strong>.</p>
        <button type="button" className="action action-yellow" autoFocus onClick={() => successDialog.current?.close()}>GOT IT ✓</button>
      </dialog>
    </div>
  );
}
