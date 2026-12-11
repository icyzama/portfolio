import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { PreviewImage } from "@/components/ui/preview-image";
import { Tags } from "@/components/ui/tags";
import { organizations, projects, workExperience } from "@/content/portfolio";
import { ExperienceTabs } from "./experience-tabs";

const hackathons = projects.filter(
  (project) => project.category === "Hackathon" || project.slug === "smartflood",
);

export function ExperiencesPage({ tab }: { tab?: string }) {
  const activeTab = tab === "orgs" ? 1 : tab === "hackathons" ? 2 : 0;

  return (
    <>
      <PageHeader title="Experience" description="Professional development work, student leadership, and projects built with a team." />
      <ExperienceTabs activeTab={activeTab} />
      <div id="experience-panel" className="panel wrap" role="tabpanel" tabIndex={0} aria-labelledby={`experience-tab-${activeTab}`}>
        <section aria-labelledby="work-title" hidden={activeTab !== 0}>
          <h2 id="work-title">Work experience</h2>
          <div className="rows">
            {workExperience.map((item) => (
              <article className="row" key={item.company}>
                <p className="muted">{item.period}</p>
                <div>
                  <h3>{item.role}</h3>
                  <p className="role">{item.company}</p>
                  <p className="muted">{item.summary}</p>
                  <ul className="bullets">{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
                  <Tags items={item.tags} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="leadership-title" hidden={activeTab !== 1}>
          <h2 id="leadership-title">Student leadership</h2>
          <div className="rows">
            {organizations.map((item) => (
              <article className="org" key={`${item.name}-${item.role}`}>
                {item.photo && (
                  <figure className="shot">
                    <PreviewImage src={item.photo} alt={item.photoAlt ?? `${item.name} banner`} fill sizes="(max-width: 860px) 460px, 280px" className={item.photoFit === "contain" ? "contain" : undefined} />
                  </figure>
                )}
                <div>
                  <h3>{item.role}</h3>
                  <p className="role">{item.name}</p>
                  <p className="muted">{item.period}</p>
                  <p>{item.description}</p>
                  {item.highlights && <ul className="bullets">{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>}
                  {item.link && <div className="links"><a className="text-link" href={item.link} target="_blank" rel="noreferrer" aria-label={`Visit ${item.shortName} on Facebook`}>Visit organization</a></div>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="hackathons-title" hidden={activeTab !== 2}>
          <h2 id="hackathons-title">Hackathons and capstone</h2>
          <div className="rows">
            {hackathons.map((project) => (
              <article className="org" key={project.slug}>
                {project.preview && (
                  <figure className="shot">
                    <PreviewImage src={project.preview.src} alt={project.preview.alt} fill sizes="(max-width: 860px) 460px, 280px" />
                  </figure>
                )}
                <div>
                  <h3>{project.name}</h3>
                  <p className="role">{project.recognition}</p>
                  <p className="muted">{project.year}</p>
                  <p>{project.description}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="links"><Link className="text-link" href="/projects">View all projects</Link></div>
        </section>
      </div>
    </>
  );
}
