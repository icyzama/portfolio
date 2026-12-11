"use client";

import { useEffect, useRef, useState } from "react";
import { Asset } from "@/components/ui/design";
import { EditorialHero } from "@/components/ui/editorial";
import editorialStyles from "@/components/ui/editorial.module.css";
import { profile } from "@/content/profile";
import successStyles from "./contact-success.module.css";
import pageStyles from "@/components/ui/page-system.module.css";
import { TitlePanel } from "@/components/ui/title-panel";
import styles from "./contact-page.module.css";

const topics = [
  ["job", "Job or internship"],
  ["project", "Freelance project"],
  ["collaboration", "Collaboration"],
  ["general", "General question"],
];

const facts = [
  ["LOOKING FOR", "Web, AI, and DevOps roles"],
  ["BASED IN", "Manila, Philippines"],
  ["GRADUATING", profile.expectedGraduation],
  ["REPLIES", "Usually within 24 hours"],
];

export function ContactPage() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [topic, setTopic] = useState("");
  const [copied, setCopied] = useState(false);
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
      <TitlePanel label="Contact introduction" className={styles.intro}>
        <EditorialHero
          label="04 / CONTACT"
          title="LET’S"
          highlight="TALK."
          description="Hiring, building something, or just curious? Pick a channel or send a message."
          topics={["EMAIL", "LINKEDIN", "GITHUB"]}
          className={editorialStyles.openingHero}
        />
      </TitlePanel>
      <div className="contact-links">
        <div className={styles.emailChannel}>
        <a href={`mailto:${profile.email}`}>
          <span className="contact-icon" aria-hidden="true">
            <Asset src="/skills/contact-gmail.svg" width={30} height={23} />
          </span>
          <span>
            <small>EMAIL</small>
            <strong>{profile.email}</strong>
          </span>
        </a>
        <button type="button" className={styles.copy} onClick={copyEmail} data-copied={copied} aria-label="Copy email address">
          <span aria-live="polite">{copied ? "COPIED ✓" : "COPY"}</span>
        </button>
        </div>
        <a href={profile.github} target="_blank" rel="noreferrer">
          <span className="contact-icon" aria-hidden="true">
            <Asset src="/skills/contact-github.svg" width={30} />
          </span>
          <span>
            <small>GITHUB</small>
            <strong>github.com/icyzama</strong>
          </span>
          <span className={styles.arrow} aria-hidden="true">↗</span>
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          <span className="contact-icon" aria-hidden="true">
            <Asset src="/skills/contact-linkedin.svg" width={30} />
          </span>
          <span>
            <small>LINKEDIN</small>
            <strong>linkedin.com/in/reynaldquijano</strong>
          </span>
          <span className={styles.arrow} aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="contact-grid screen-panel">
        <form className="contact-form" onSubmit={submit} aria-busy={sending}>
          <div className={styles.formHeading}>
            <p className={styles.eyebrow}>01 / DIRECT MESSAGE</p>
            <h2>SEND A MESSAGE.</h2>
          </div>
          <fieldset className="contact-fields" disabled={sending}>
          <div className={styles.topics} role="radiogroup" aria-labelledby="contact-topic-label">
            <p className={styles.label} id="contact-topic-label">What’s it about?</p>
            {topics.map(([value, label]) => (
              <label key={value}>
                <input type="radio" name="topic" value={value} checked={topic === value} onChange={() => setTopic(value)} required />
                <span>{label}</span>
              </label>
            ))}
          </div>
          <div className="form-pair">
            <label>
              <span className={styles.label}>Your name</span>
              <input
                name="name"
                placeholder="Juan Dela Cruz"
                autoComplete="name"
                required
                maxLength={100}
              />
            </label>
            <label>
              <span className={styles.label}>Email address</span>
              <input
                name="email"
                type="email"
                placeholder="you@email.com"
                autoComplete="email"
                required
                maxLength={254}
              />
            </label>
          </div>
          <label>
            <span className={styles.label}>Company <span className={styles.optional}>(optional)</span></span>
            <input name="organization" placeholder="Where you work or study" maxLength={120} autoComplete="organization" />
          </label>
          {topic === "project" && (
            <label>
              <span className={styles.label}>Timeline <span className={styles.optional}>(optional)</span></span>
              <select name="timeline" defaultValue="">
                <option value="">Choose one</option>
                <option value="asap">As soon as possible</option>
                <option value="within-month">Within a month</option>
                <option value="one-to-three-months">1–3 months</option>
                <option value="flexible">Flexible / still planning</option>
              </select>
            </label>
          )}
          <label>
            <span className={styles.label}>Your message</span>
            <textarea
              name="message"
              placeholder="What are you working on, and how can I help?"
              required
              maxLength={5000}
              rows={5}
            />
          </label>
          </fieldset>
          <button ref={submitButton} type="submit" className="action action-yellow" disabled={sending}>
            {sending ? "SENDING…" : "SEND MESSAGE →"}
          </button>
          <p className={styles.note}>Sends your message directly to Reynald’s inbox.</p>
          <p className="form-status" role={failed ? "alert" : "status"} aria-live="polite">
            {status}
          </p>
        </form>
        <aside className="contact-aside">
          <h2>
            LET&apos;S BUILD
            <br />
            SOMETHING
            <br />
            TOGETHER.
          </h2>
          <p>I’m open to offers. Tell me about the role or idea, and I’ll get back to you.</p>
          <dl className={styles.facts}>
            {facts.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </aside>
      </div>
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
