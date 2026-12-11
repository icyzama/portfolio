import Image from "next/image";
import Link from "next/link";
import portrait from "../../../public/figma/about-img74051.png";
import { Asset } from "@/components/ui/design";
import pageStyles from "@/components/ui/page-system.module.css";
import { organizations, profile, projects, workExperience } from "@/content/portfolio";
import { ProjectCard } from "@/features/projects/project-card";
import projectStyles from "@/features/projects/projects.module.css";
import styles from "./home.module.css";

const updates = [
  { icon: "iconbriefcase", text: "IT Intern - Upturn Business Solutions" },
  { icon: "iconusers", text: "Former CEO & Lead - AWS Learning Club, Legarda" },
  { icon: "icontrophy", text: "Capstone Project: SmartFlood: AI-Optimized Relief Allocation with Near-Real-Time Flood Monitoring for Flood-Affected Communities" },
  { icon: "iconflask", text: "Director for Marketing - AWS Student User Group PH" },
];

/** "November 2026" becomes "Nov 2026", matching the organization dates. */
const shortMonth = (date: string) => date.replace(/^([A-Z][a-z]{2})[a-z]* (?=\d)/, "$1 ");

const experience = [
  ...workExperience.map((item) => ({
    role: item.role,
    name: item.company,
    period: `${shortMonth(item.start)} - ${shortMonth(item.end)}`,
    summary: item.highlights[0],
    href: "/experiences?tab=internships",
  })),
  ...organizations.slice(0, 1).map((item) => ({
    role: item.role,
    name: item.name,
    period: item.period,
    summary: item.description,
    href: "/experiences?tab=orgs",
  })),
];

const tools = [
  ["react", "React"],
  ["typescript", "TypeScript"],
  ["nodedotjs", "Node.js"],
  ["express", "Express.js"],
  ["supabase", "Supabase"],
  ["python", "Python"],
  ["amazonaws", "AWS"],
  ["figma", "Figma"],
];

export function HomePage() {
  return (
    <div className={pageStyles.surface}>
      <header className="home-masthead">
        <p className="eyebrow">Manila, Philippines</p>
        <h1>{profile.name}</h1>
        <p className="home-brand-note">
          <span className="home-brand-dot" aria-hidden="true" />
          <span className="home-brand-copy">
            <strong>FULL STACK DEVELOPER</strong>
            <small>CLOUD + COMMUNITY LEADERSHIP</small>
          </span>
        </p>
      </header>

      <div className={styles.hero}>
        <div className={styles.intro}>
          <h2>
            TURNING
            <br />
            CONCEPTS
            <br />
            INTO
            <br />
            <span>SOLUTIONS</span>
          </h2>
          <p>
            I’m a full-stack developer and fourth-year IT student. I build web applications from
            interface to database, and I’m open to job opportunities and freelance projects.
          </p>
          <div className={styles.actions}>
            <Link className={`${pageStyles.button} ${styles.primary}`} href="/projects">
              See my work <span aria-hidden="true">→</span>
            </Link>
            <Link className={pageStyles.button} href="/contact">
              Contact me
            </Link>
          </div>
        </div>
        <figure className={styles.portrait}>
          <div className={styles.photo}>
            <Image src={portrait} alt="Reynald Quijano" sizes="(max-width: 900px) calc(100vw - 48px), 34vw" preload />
          </div>
          <figcaption>
            <strong>{workExperience[0].role}</strong>
            <span>{workExperience[0].company}</span>
          </figcaption>
        </figure>
      </div>

      <div className="latest-strip" role="region" aria-label="Latest updates">
        <h2>LATEST</h2>
        <div className="latest-viewport">
          <div className="latest-items">
            {[0, 1].map((copy) => (
              <div className="latest-group" key={copy} aria-hidden={copy === 1}>
                {updates.map((item) => (
                  <span key={item.text}>
                    <Asset src={`/figma/home-${item.icon}.svg`} width={14} />
                    {item.text}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className={styles.section} aria-labelledby="home-work">
        <header className={styles.heading}>
          <h2 id="home-work">
            SELECTED <span>WORK.</span>
          </h2>
          <Link href="/projects">All projects →</Link>
        </header>
        <div className={projectStyles.list}>
          {projects.slice(0, 3).map((project, index) => (
            <ProjectCard key={project.slug} project={project} wide={index === 0} />
          ))}
        </div>
      </section>

      <section className={`${styles.section} ${styles.ruled}`} aria-labelledby="home-experience">
        <header className={styles.heading}>
          <h2 id="home-experience">
            RECENT <span>EXPERIENCE.</span>
          </h2>
          <Link href="/experiences">All experience →</Link>
        </header>
        <ol className={styles.roles}>
          {experience.map((item) => (
            <li key={`${item.name}-${item.role}`}>
              <p className={styles.period}>{item.period}</p>
              <div>
                <h3>
                  <Link href={item.href}>{item.role}</Link>
                </h3>
                <p className={styles.company}>{item.name}</p>
              </div>
              <p className={styles.summary}>{item.summary}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.about} aria-labelledby="home-about">
        <div className={styles.bio}>
          <h2 id="home-about">WHO AM I?</h2>
          <p>{profile.homeBio}</p>
          <Link className={pageStyles.button} href="/about">
            More about me <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className={styles.toolkit}>
          <h2>WHAT I WORK WITH</h2>
          <ul>
            {tools.map(([logo, label]) => (
              <li key={logo}>
                <Asset src={`/skills/${logo}.svg`} width={32} />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.cta} aria-labelledby="home-cta">
        <h2 id="home-cta">
          LET&apos;S WORK
          <br />
          TOGETHER.
        </h2>
        <div>
          <p>Hiring for a role, or have a project in mind? Send me a message.</p>
          <Link className={`${pageStyles.button} ${styles.primary}`} href="/contact">
            Get in touch <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
