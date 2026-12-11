import Link from "next/link";
import { profile } from "@/content/profile";

export function ContactCta() {
  return (
    <section className="cta" aria-label="Get in touch">
      <div className="wrap">
        <div>
          <h2>Hiring for your team?</h2>
          <p>I’m open to opportunities in full-stack development, cloud, and data. Connect with me on LinkedIn for my background and availability.</p>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
            Connect on LinkedIn
          </a>
        </div>
        <div>
          <h2>Have a project in mind?</h2>
          <p>I take on freelance websites and web applications. Tell me what you need, and we’ll work out the scope together.</p>
          <Link className="btn" href="/contact">
            Discuss a project
          </Link>
        </div>
      </div>
    </section>
  );
}
