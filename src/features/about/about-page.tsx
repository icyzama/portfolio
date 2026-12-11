import Image from "next/image";
import portrait from "../../../public/figma/about-img74051.png";
import pageStyles from "@/components/ui/page-system.module.css";
import { EditorialHero } from "@/components/ui/editorial";
import editorialStyles from "@/components/ui/editorial.module.css";
import { TitlePanel } from "@/components/ui/title-panel";
import { pageLabels } from "@/components/ui/page-label";
import { profile } from "@/content/portfolio";
import styles from "./about-bio.module.css";
import skillsStyles from "./about-skills.module.css";
import { Portrait3D } from "./portrait-3d";
import { SkillGroup } from "./skill-group";

const skillGroups = [
  {
    label: "Frontend",
    skills: [
      { label: "React.js", logo: "react", description: "Build interactive interfaces with reusable components." },
      { label: "Next.js", logo: "nextdotjs", description: "Build full-stack React apps with pages and API routes." },
      { label: "Inertia.js", logo: "inertia", description: "Connect React pages to a Laravel backend." },
      { label: "Flutter", logo: "flutter", description: "Build mobile app screens and class projects with Dart." },
      { label: "HTML5", logo: "html5", description: "Structure web pages with semantic, accessible markup." },
      { label: "CSS3", logo: "css", description: "Style responsive layouts, typography, and animations." },
      { label: "SCSS", logo: "sass", description: "Organize styles with variables, nesting, and reusable mixins." },
      { label: "Tailwind CSS", logo: "tailwindcss", description: "Create responsive interfaces with utility classes." },
    ],
  },
  {
    label: "Backend",
    skills: [
      { label: "Node.js", logo: "nodedotjs", description: "Run JavaScript on the server for backend applications." },
      { label: "Express.js", logo: "express", description: "Build web APIs with routing and middleware." },
      { label: "Laravel", logo: "laravel", description: "Build PHP applications with routing and controllers." },
      { label: "Zod", logo: "zod", description: "Validate form data and AI responses." },
      { label: "Resend", logo: "resend", description: "Send emails from web apps through an API." },
    ],
  },
  {
    label: "AI",
    skills: [
      { label: "OpenAI API", logo: "openai", description: "Add AI features with structured, predictable responses." },
      { label: "Claude Code", logo: "claude", description: "Build with an AI coding agent using project rules and reusable skills." },
    ],
  },
  {
    label: "Cloud & DevOps",
    skills: [
      { label: "Docker", logo: "docker", description: "Run apps and databases in containers for local development." },
      { label: "Railway", logo: "railway", description: "Work with web apps and databases hosted in the cloud." },
      { label: "Vercel", logo: "vercel", description: "Deploy websites from GitHub." },
      { label: "GitHub Actions", logo: "githubactions", description: "Run automated checks on every pull request." },
      { label: "Amazon EC2", logo: "amazon-ec2", description: "Run applications on configurable cloud servers." },
      { label: "Amazon S3", logo: "amazon-s3", description: "Store files and assets in cloud object storage." },
      { label: "Amazon DynamoDB", logo: "amazon-dynamodb", description: "Store key-value and document data in a managed database." },
    ],
  },
  {
    label: "QA & Testing",
    skills: [
      { label: "Manual Testing", logo: "manual-testing", description: "Check features by hand using written test cases." },
      { label: "Bug Reports", logo: "bug-reports", description: "Document bugs clearly so developers can fix them." },
      { label: "Playwright", logo: "playwright", description: "Automate browser tests for web apps." },
      { label: "Vitest", logo: "vitest", description: "Test React components and TypeScript code." },
      { label: "Pest", logo: "pest", description: "Test Laravel features and pages." },
      { label: "Testing Library", logo: "testinglibrary", description: "Test React pages the way people use them." },
    ],
  },
  {
    label: "Databases",
    skills: [
      { label: "PostgreSQL", logo: "postgresql", description: "Store and query relational data." },
      { label: "MongoDB Atlas", logo: "mongodb", description: "Manage document databases through a cloud platform." },
      { label: "MySQL", logo: "mysql", description: "Store and query structured data with SQL." },
      { label: "Supabase", logo: "supabase", description: "Build with PostgreSQL, authentication, and storage services." },
    ],
  },
  {
    label: "Languages",
    skills: [
      { label: "JavaScript", logo: "javascript", description: "Add application logic and interactive web behavior." },
      { label: "TypeScript", logo: "typescript", description: "Add static types to JavaScript for clearer, safer code." },
      { label: "PHP", logo: "php", description: "Write server-side logic for Laravel apps." },
      { label: "Dart", logo: "dart", description: "Write application logic for mobile and web interfaces." },
      { label: "Python", logo: "python", description: "Write scripts for automation and data processing." },
    ],
  },
  {
    label: "Design",
    skills: [
      { label: "Figma", logo: "figma", description: "Design interfaces and prototype user flows." },
      { label: "Adobe Photoshop", logo: "adobephotoshop", description: "Edit images and create visual assets." },
      { label: "Canva", logo: "canva", description: "Create graphics, presentations, and visual content." },
      { label: "CapCut", logo: "capcut", description: "Edit videos with captions, transitions, and effects." },
    ],
  },
  {
    label: "Tools",
    skills: [
      { label: "Git", logo: "git", description: "Track code changes and manage development branches." },
      { label: "GitHub", logo: "github", description: "Host repositories and collaborate through pull requests." },
      { label: "Vite", logo: "vite", description: "Run and bundle frontend code quickly." },
    ],
  },
];
/** Home shows the bio and the skills as separate sections. The About page shows both. */
export function AboutPage({ part }: { part?: "bio" | "skills" }) {
  return (
    <div className={pageStyles.surface}>
      <div className="about-deck">
      {part !== "skills" && <>
      <TitlePanel id="about-me" label="About introduction" className="about-opening about-panel">
        <EditorialHero
          label={pageLabels.about}
          title="ABOUT"
          highlight="ME."
          description="Get to know me, explore my technical skills, and learn what shapes my approach to building for the web."
          topics={["WEB", "AI", "DEVOPS"]}
          className={`${editorialStyles.openingHero} about-editorial-hero`}
        />
      </TitlePanel>
      <section id="about-bio" className={`${styles.bio} about-panel`} aria-labelledby="bio-title">
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{part ? "THE PERSON BEHIND THE CODE" : "02 / THE PERSON BEHIND THE CODE"}</p>
          <h2 id="bio-title" className={styles.heading}>HEY, I&apos;M<br /><span>REYNALD.</span></h2>
          <p className={styles.lead}>Building for the web.<br />Moving into AI and DevOps.</p>
          <div className={styles.story}>
            <p>I’m Reynald, a fourth-year BS Information Technology student at National University – Manila, specializing in Mobile and Web Applications. I build web apps with React, TypeScript, and PostgreSQL, and I’m moving into AI and DevOps.</p>
            <p>Currently an IT Intern at Upturn Business Solutions, I build internal web apps and troubleshoot technical problems. Before that, I was a Full Stack Developer Intern at NexVision Innovations, where I developed NexCRM and tested the company’s HRIS. Beyond the code, I help organize AWS learning initiatives and bring student technology communities together.</p>
          </div>
          <div className={styles.focus}>
            <p className={styles.eyebrow}>WHERE I FOCUS</p>
            <ul><li>Web Development</li><li>AI Integration</li><li>Cloud &amp; DevOps</li></ul>
          </div>
          <div className={styles.actions}>
            <a
              className="action action-yellow"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" style={{ flexShrink: 0 }}>
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              Connect with Me
            </a>
          </div>
        </div>
        <figure className={styles.portraitPanel}>
          <div className={styles.portraitMeta}><span>MANILA, PHILIPPINES</span><span aria-hidden="true">↗</span></div>
          <Portrait3D><Image
            src={portrait}
            width={1279}
            height={1919}
            sizes="(max-width: 700px) 300px, (max-width: 1100px) 32vw, 360px"
            alt="Reynald Quijano"
            className={styles.portrait}
            preload
          /></Portrait3D>
          <figcaption className={styles.role}><span className={styles.eyebrow}>CURRENTLY AT UPTURN</span><strong>IT Intern</strong></figcaption>
          <p className={styles.graduation}>EXPECTED GRADUATION / {profile.expectedGraduation.toUpperCase()}</p>
        </figure>
        <div className={styles.expertise} aria-label="How I contribute">
          {[
            ["01", "BUILD", "Full Stack Development", "Responsive interfaces, APIs, and databases that work together."],
            ["02", "DESIGN", "UI/UX & Product Design", "Clear flows and thoughtful interfaces shaped around the people using them."],
            ["03", "LEAD", "Community & Technology", "Creating opportunities for students to learn cloud technology and build together."],
          ].map(([number, label, title, description]) => (
            <article key={number} className={styles.expertiseItem}>
              <div className={styles.expertiseMeta}><span>{number}</span><p className={styles.eyebrow}>{label}</p></div>
              <h3>{title}</h3><p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      </>}
      {part !== "bio" && <>
      <section id="tech-stack" className={`${skillsStyles.stack} about-panel`} aria-labelledby="skills-title">
        <header className={skillsStyles.header}>
          <div>
            <p className={skillsStyles.eyebrow}>{part ? "MY TOOLKIT" : "03 / MY TOOLKIT"}</p>
            <h2 id="skills-title">TECHNICAL <span>SKILLS.</span></h2>
          </div>
          <p className={skillsStyles.intro}>From interfaces and APIs to databases and cloud infrastructure.</p>
        </header>
        <div className={skillsStyles.groups} data-skill-tree>
          {skillGroups.map((group, index) => (
            <SkillGroup key={group.label} group={group} index={index} />
          ))}
        </div>
      </section>
      <div className="about-facts">
        {[
          ["Year", "SENIOR (4TH YR)"],
          ["Major", "INFORMATION TECH - MWA"],
          ["Status", "OPEN TO OFFERS"],
        ].map(([label, value], i) => (
          <section key={label}>
            <span className={`fact-rule fact-rule-${i}`} />
            <p className="eyebrow">{label}</p>
            <h2>{value}</h2>
          </section>
        ))}
      </div>
      </>}
      </div>
    </div>
  );
}
