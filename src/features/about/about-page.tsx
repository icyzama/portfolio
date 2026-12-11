import Image from "next/image";
import portrait from "../../../public/figma/about-img74051.png";
import { ContactCta } from "@/components/ui/contact-cta";
import { PageHeader } from "@/components/ui/page-header";
import { Tags } from "@/components/ui/tags";
import { profile } from "@/content/profile";
import { skillGroups } from "@/content/skills";

const facts = [
  ["Current role", "Full Stack Developer Intern, NexVision Innovations"],
  ["Education", "BS Information Technology, National University - Manila"],
  ["Expected graduation", profile.expectedGraduation],
  ["Location", "Manila, Philippines"],
];

export function AboutPage() {
  return (
    <>
      <PageHeader title="About me" description="A full-stack developer who cares about reliable software, clear interfaces, and helping others learn." />
      <section className="wrap about-grid" style={{ paddingBottom: "clamp(3.5rem, 7vw, 6.5rem)" }} aria-label="Biography">
        <div className="prose">
          {profile.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <div className="actions">
            {profile.resume && <a className="btn" href={profile.resume} download>Download resume</a>}
            <a className={profile.resume ? "btn btn-outline" : "btn"} href={profile.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn</a>
            <a className="btn btn-outline" href={profile.github} target="_blank" rel="noreferrer">View GitHub</a>
          </div>
        </div>
        <aside aria-label="At a glance">
          <div className="portrait">
            <Image src={portrait} alt="Reynald Quijano" sizes="360px" preload />
          </div>
          <dl className="facts">
            {facts.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </aside>
      </section>
      <section className="section section-tint" aria-labelledby="skills-title">
        <div className="wrap">
          <div className="section-head"><h2 id="skills-title">Technical skills</h2></div>
          <div className="rows skills">
            {skillGroups.map((group) => (
              <div className="row" key={group.label}>
                <h3>{group.label}</h3>
                <Tags items={group.skills} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
