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
          <div className={styles.headline}>
            <h1 id="contact-title">YOUR IDEA,<br />MY CODE. <span>LET’S TALK.</span></h1>
            <svg className={styles.star} viewBox="0 0 100 100" aria-hidden="true"><path d="M50 3C54 34 66 46 97 50C66 54 54 66 50 97C46 66 34 54 3 50C34 46 46 34 50 3Z" /></svg>
          </div>
          <p className={styles.lead}>I’m open to web, AI, and DevOps roles. I usually reply within 24 hours.</p>
          <div className={styles.connect}>
            <p>Stay connected</p>
            <ul>
              <li><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Asset src="/skills/contact-linkedin.svg" width={26} /></a></li>
              <li><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Asset src="/skills/contact-github.svg" width={26} /></a></li>
              <li className={styles.email}>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <button type="button" onClick={copyEmail} data-copied={copied} aria-label="Copy email address">
                  <span aria-live="polite">{copied ? "Copied ✓" : "Copy"}</span>
                </button>
              </li>
            </ul>
          </div>
        </div>
        <form className={styles.form} onSubmit={submit} aria-busy={sending} aria-label="Send a message">
          <fieldset className={styles.fields} disabled={sending}>
            <div className={styles.pair}>
              <label>
                <span>Name</span>
                <input name="name" autoComplete="name" required maxLength={100} />
              </label>
              <label>
                <span>Email</span>
                <input name="email" type="email" autoComplete="email" required maxLength={254} />
              </label>
            </div>
            <label>
              <span>What’s it about?</span>
              <select name="topic" value={topic} onChange={(event) => setTopic(event.target.value)} required>
                <option value="" disabled>Choose one</option>
                {topics.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>
            <label>
              <span>Message</span>
              <textarea name="message" required maxLength={5000} rows={5} />
            </label>
          </fieldset>
          <button ref={submitButton} type="submit" className="action action-yellow" disabled={sending}>
            {sending ? "SENDING…" : "SEND MESSAGE →"}
          </button>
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
