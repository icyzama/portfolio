import Image from "next/image";
import Link from "next/link";
import { Carousel } from "@/components/ui/carousel";
import { PreviewImage } from "@/components/ui/preview-image";
import { organizations, projects, workExperience } from "@/content/portfolio";
import styles from "./experiences.module.css";
import pageStyles from "@/components/ui/page-system.module.css";
import { EditorialHero, EditorialTags } from "@/components/ui/editorial";
import { pageLabels } from "@/components/ui/page-label";
import { ExperiencePhoto } from "./experience-photo";
import { ExperienceTabs } from "./experience-tabs";

const hackathons = projects.filter(
  (project) => project.category === "Hackathon" || project.slug === "smartflood",
);

export function ExperiencesPage({ tab, highlights = false }: { tab?: string; highlights?: boolean }) {
  const activeTab = tab === "hackathons" ? 1 : tab === "internships" ? 2 : 0;


  return (
    <div className={`${pageStyles.surface} focus-sections`}>
      <section className={styles.intro} aria-label="Experiences introduction">
        <EditorialHero
          label={pageLabels.experiences}
          title="EXPERIENCE."
          highlight="IN ACTION."
          description="Building applications, bringing communities together, and learning through real projects."
          topics={["DEVELOPMENT", "COMMUNITY", "COLLABORATION"]}
        />
      </section>
      {!highlights && <ExperienceTabs activeTab={activeTab} counts={[organizations.length, hackathons.length, workExperience.length]} />}
      <div
        id="experience-panel"
        className={`${styles.panel} ${highlights ? styles.highlights : ""}`}
        {...(highlights ? {} : { role: "tabpanel", tabIndex: 0, "aria-labelledby": `experience-tab-${activeTab}` })}
      >
      <section className={`${styles.section} screen-panel`} aria-labelledby="organizations-title" hidden={!highlights && activeTab !== 0}>
        <header className={styles.sectionHeading}>
          <p className={styles.eyebrow}>{highlights ? "LEADERSHIP" : "01 / STUDENT ORGANIZATIONS"}</p>
          <h2 id="organizations-title">LEARNING WITH COMMUNITY.</h2>
          <p className={styles.sectionDescription}>Taking on student leadership roles and creating opportunities to learn and build together.</p>
        </header>
        <div className={styles.organizationRow}>
          <Carousel label="Student leadership roles" focus loop dots autoplay>
          {organizations.map((item) => (
            <article className={styles.organizationCard} key={`${item.name}-${item.role}`}>
              <ExperiencePhoto src={item.photo} alt={item.photoAlt ?? `${item.name} event photo`} fit={item.photoFit} sizes="(max-width: 700px) 90vw, (max-width: 1199px) 45vw, 25vw" />
              <div className={styles.organizationCardHead}>
                <h3>{item.shortName}</h3>
                <p className={styles.role}>{item.role}</p>
                <p className={styles.period}>{item.period}</p>
                <p className={styles.description}>{item.description}</p>
              </div>
              <details className={styles.contributions}>
                <summary><h4>WHAT I DID</h4><span className={styles.toggle} aria-hidden="true" /></summary>
                {item.name !== item.shortName && <p className={styles.fullName}>{item.name}</p>}
                {item.highlights && <ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>}
                <div><EditorialTags items={item.tags} /></div>
                {item.link && <a className={`${pageStyles.button} ${styles.orgLink}`} href={item.link} target="_blank" rel="noreferrer">VIEW ORGANIZATION <span aria-hidden="true">↗</span></a>}
              </details>
            </article>
          ))}
          </Carousel>
        </div>
        {highlights && <p className={styles.seeAll}><Link className={pageStyles.button} href="/experiences?tab=orgs" data-full-page>SEE ALL EXPERIENCES →</Link></p>}
      </section>

      <section className={`${styles.section} screen-panel`} aria-labelledby="projects-title" hidden={highlights || activeTab !== 1}>
        <header className={styles.sectionHeading}>
          <p className={styles.eyebrow}>02 / PROJECTS & HACKATHONS</p>
          <h2 id="projects-title">BUILDING WITH A TEAM.</h2>
          <p className={styles.sectionDescription}>Ideas shaped through collaboration, research, and hands-on development.</p>
        </header>
        <div className={styles.projectGrid}>{hackathons.map((project, index) => (
          <article className={styles.project} key={project.slug}>
            {project.slug === "smartflood" ? (
              <figure
                className={`${styles.photo} ${styles.smartFloodPhoto}`}
              >
                {project.preview && <PreviewImage src={project.preview.src} alt={project.preview.alt} fill sizes="(max-width: 700px) 85vw, (max-width: 1000px) 42vw, 28vw" className={styles.smartFloodImage} />}
              </figure>
            ) : (
              <ExperiencePhoto
                src={project.preview?.src}
                alt={project.preview?.alt ?? `${project.name} team or event photo`}
                sizes="(max-width: 700px) 85vw, (max-width: 1000px) 42vw, 28vw"
              />
            )}
            <div className={styles.projectMeta}><span className={styles.projectNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><span>{project.year} / {project.category}</span></div>
            <p className={styles.recognition}>{project.recognition}</p><h3>{project.name}</h3>{project.subtitle && <p className={styles.projectSubtitle}>{project.subtitle}</p>}<p className={styles.description}>{project.description}</p>
            <EditorialTags items={project.tags} />
          </article>
        ))}</div>
      </section>

      <section className={`${styles.section} screen-panel`} aria-labelledby="internship-title" hidden={!highlights && activeTab !== 2}>
        <header className={styles.sectionHeading}>
          <p className={styles.eyebrow}>{highlights ? "INTERNSHIPS" : "03 / INTERNSHIP"}</p>
          <h2 id="internship-title">LEARNING BY BUILDING.</h2>
          <p className={styles.sectionDescription}>Applying development, testing, and IT skills in professional teams.</p>
        </header>
        <div className={styles.internshipGrid}>
        {workExperience.map((item) => (
          <article className={styles.internship} key={item.company}>
            <header className={styles.internshipHead}>
            <div className={styles.internshipMedia}>
              {item.logoFill
                ? <Image src={item.logo} alt={`${item.company} logo`} fill sizes="120px" className={styles.mediaFill} />
                : <Image src={item.logo} alt={`${item.company} logo`} width={200} className={styles.mediaLogo} />}
            </div>
            <div className={styles.internshipTitle}>
              <p className={styles.internshipDates}>
                <strong>{item.start} – {item.end}</strong>
                {item.current && <span className={styles.current}>IN PROGRESS</span>}
              </p>
              <p className={styles.eyebrow}>{item.company.toUpperCase()}</p>
              <h3>{item.role}</h3>
            </div>
              <dl className={styles.results}>
                {item.results.map((result) => (
                  <div key={result.label}><dt>{result.label}</dt><dd>{result.value}</dd></div>
                ))}
              </dl>
            </header>
            <div className={styles.internshipCopy}>
              <p className={styles.summary}>{item.summary}</p>
              <ul className={styles.responsibilities}>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
              <EditorialTags items={item.tags} />
            </div>
          </article>
        ))}
        </div>
      </section>
      </div>
    </div>
  );
}
