"use client";

import { useEffect, useRef, useState } from "react";
import { Asset } from "@/components/ui/design";
import { profile } from "@/content/profile";
import successStyles from "./contact-success.module.css";
import pageStyles from "@/components/ui/page-system.module.css";
import styles from "./contact-page.module.css";

export function ContactPage() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [topic, setTopic] = useState("");
  const [draftEmail, setDraftEmail] = useState("");
  const inFlight = useRef(false);
  const successDialog = useRef<HTMLDialogElement>(null);
  const sendingDialog = useRef<HTMLDialogElement>(null);
  const submitButton = useRef<HTMLButtonElement>(null);
  const [replyEmail, setReplyEmail] = useState("");
  const message = useRef<HTMLTextAreaElement>(null);
  // A service button can open the form with the reason and service filled in.
  useEffect(() => {
    const prefill = (search: string) => {
      const params = new URLSearchParams(search);
      if (params.get("topic") !== "project") return;
      setTopic("project");
      const service = params.get("service");
      if (service && message.current && !message.current.value) message.current.value = `Hi Reynald, I’m interested in ${service}. Here’s my idea: `;
    };
    // Reached through the form, so it also works where window is not a global.
    const win = message.current?.ownerDocument.defaultView;
    if (!win) return;
    prefill(win.location.search);
    const onPrefill = (event: Event) => prefill((event as CustomEvent<string>).detail);
    win.addEventListener("contact-prefill", onPrefill);
    return () => win.removeEventListener("contact-prefill", onPrefill);
  }, []);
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
      <div className={`${styles.grid} screen-panel`}>
        <section className={styles.intro} aria-labelledby="contact-title">
          <p className={styles.eyebrow}>04 / CONTACT</p>
          <h1 id="contact-title">LET’S<br /><span>TALK.</span></h1>
          <p className={styles.caption}><span aria-hidden="true" />Job, project, or just hello</p>
        </section>
        <div className={styles.desk}>
          <form className={styles.terminal} onSubmit={submit} aria-busy={sending} aria-labelledby="contact-form-title">
            <div className={styles.bar}>
              <span className={styles.lights} aria-hidden="true"><i /><i /><i /></span>
              <h2 id="contact-form-title">SEND A MESSAGE</h2>
            </div>
            <fieldset className={styles.lines} disabled={sending}>
              <label>
                <span>Name</span>
                <input name="name" placeholder="Your name" autoComplete="name" required maxLength={100} />
              </label>
              <label>
                <span>Email</span>
                <input name="email" type="email" placeholder="your@email.com" autoComplete="email" required maxLength={254} />
              </label>
              <label>
                <span>Company</span>
                <input name="organization" placeholder="Optional" maxLength={120} autoComplete="organization" />
              </label>
              <label>
                <span>Reason</span>
                <select name="topic" value={topic} onChange={(event) => setTopic(event.target.value)} required>
                  <option value="" disabled>Choose a reason</option>
                  <option value="job">Job or internship</option>
                  <option value="project">Freelance project</option>
                  <option value="collaboration">Collaboration</option>
                  <option value="general">General question</option>
                </select>
              </label>
              {topic === "project" && (
                <label>
                  <span>Timeline</span>
                  <select name="timeline" defaultValue="">
                    <option value="">Optional</option>
                    <option value="asap">As soon as possible</option>
                    <option value="within-month">Within a month</option>
                    <option value="one-to-three-months">1–3 months</option>
                    <option value="flexible">Flexible / still planning</option>
                  </select>
                </label>
              )}
              <label className={styles.message}>
                <span>Message</span>
                <textarea ref={message} name="message" placeholder="What’s on your mind?" required maxLength={5000} rows={4} />
              </label>
            </fieldset>
            <div className={styles.run}>
              <button ref={submitButton} type="submit" className="action action-yellow" disabled={sending}>
                {sending ? "SENDING…" : "SEND MESSAGE →"}
              </button>
              <p>Goes straight to my inbox.</p>
            </div>
            <div className={styles.status} role={failed ? "alert" : "status"} aria-live="polite">
              {status && <p>{status}</p>}
              {failed && <a href={draftEmail}>Send it as an email instead →</a>}
            </div>
          </form>
        </div>
        <aside className={styles.offer}>
          <h2>LET’S BUILD<br />SOMETHING<br />TOGETHER.</h2>
          <p>I usually reply within 24 hours</p>
          <span className={styles.square} aria-hidden="true" />
        </aside>
        <nav className={styles.channels} aria-label="Contact links">
          <a href={`mailto:${profile.email}`} data-tone="yellow">
            <span className={styles.logo}><Asset src="/skills/contact-gmail.svg" width={26} height={20} /></span>
            <span><strong>Email</strong><small>{profile.email}</small></span>
            <b aria-hidden="true">→</b>
          </a>
          <a href={profile.linkedin} data-tone="orange">
            <span className={styles.logo}><Asset src="/skills/contact-linkedin.svg" width={26} /></span>
            <span><strong>LinkedIn</strong><small>in/reynaldquijano</small></span>
            <b aria-hidden="true">→</b>
          </a>
          <a href={profile.github} data-tone="blue">
            <span className={styles.logo}><Asset src="/skills/contact-github.svg" width={26} /></span>
            <span><strong>GitHub</strong><small>icyzama</small></span>
            <b aria-hidden="true">→</b>
          </a>
        </nav>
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
