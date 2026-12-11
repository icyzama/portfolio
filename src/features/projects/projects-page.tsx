"use client";

import { useState } from "react";
import { PreviewImage } from "@/components/ui/preview-image";
import { EditorialHero, EditorialLink } from "@/components/ui/editorial";
import { projects } from "@/content/portfolio";
import styles from "@/components/ui/editorial.module.css";
import { pageLabels } from "@/components/ui/page-label";
import pageStyles from "@/components/ui/page-system.module.css";
import { TitlePanel } from "@/components/ui/title-panel";
import listStyles from "./projects.module.css";

const categories = ["All", "Hackathon", "University Project", "Personal"];
const categoryLabels = ["All Projects", "Hackathons", "University Projects", "Personal Projects"];
export function ProjectsPage() {
  const [category, setCategory] = useState("All");
  const visible = category === "All" ? projects : projects.filter((project) => project.category === category);
  return (
    <div className={`${pageStyles.surface} focus-sections`}>
      <TitlePanel label="Projects introduction">
        <EditorialHero label={pageLabels.projects} title="SELECTED" highlight="WORK." description="Interfaces, applications, and ideas built through university projects and hackathons." topics={["FULL STACK", "UI/UX", "TEAMWORK"]} className={styles.openingHero} />
      </TitlePanel>
      <div className={`${styles.filters} ${styles.projectTabs}`} role="tablist" aria-label="Project categories">
        {categories.map((item, index) => (
          <button
            type="button"
            key={item}
            id={`project-tab-${index}`}
            role="tab"
            aria-selected={category === item}
            aria-controls="projects-panel"
            tabIndex={category === item ? 0 : -1}
            onClick={() => setCategory(item)}
            onKeyDown={(event) => {
              const next = event.key === "ArrowRight"
                ? (index + 1) % categories.length
                : event.key === "ArrowLeft"
                  ? (index + categories.length - 1) % categories.length
                  : event.key === "Home"
                    ? 0
                    : event.key === "End"
                      ? categories.length - 1
                      : null;
              if (next !== null) {
                event.preventDefault();
                setCategory(categories[next]);
                document.getElementById(`project-tab-${next}`)?.focus();
              }
            }}
          >
            <span className={styles.tabNumber} aria-hidden="true">0{index + 1}</span>
            {categoryLabels[index]}
          </button>
        ))}
      </div>
      <section id="projects-panel" className={`${styles.section} screen-panel`} role="tabpanel" aria-labelledby={`project-tab-${categories.indexOf(category)}`}>
        <div className={listStyles.list}>
          {visible.map((project, index) => {
            // The first project leads. A last project without a partner also goes wide, so no row has a gap.
            const wide = index === 0 || (visible.length % 2 === 0 && index === visible.length - 1);
            return (
              <article className={`${listStyles.project} ${wide ? listStyles.wide : ""}`} key={project.slug}>
                {project.preview && (
                  <figure className={listStyles.preview}>
                    <PreviewImage
                      src={project.preview.src}
                      alt={project.preview.alt}
                      sizes={wide ? "(max-width: 900px) calc(100vw - 48px), 56vw" : "(max-width: 700px) calc(100vw - 48px), 46vw"}
                      className={`${listStyles.previewImage} ${project.preview.cropTop ? listStyles.previewCropTop : ""}`}
                      fill
                    />
                  </figure>
                )}
                <div className={listStyles.body}>
                  <p className={listStyles.meta}>
                    <span className={listStyles.number} aria-hidden="true">{String(projects.indexOf(project) + 1).padStart(2, "0")}</span>
                    <span>{project.year} / {project.category}</span>
                    {project.status && <span className={listStyles.status}>{project.status}</span>}
                  </p>
                  <h2>{project.name}</h2>
                  {project.recognition !== "Personal Project" && <p className={listStyles.recognition}>{project.recognition}</p>}
                  <p className={listStyles.description}>{project.description}</p>
                  <ul className={listStyles.tools} aria-label="Skills and tools">
                    {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                  {(project.liveUrl || project.sourceUrl) && (
                    <div className={listStyles.links}>
                      {project.liveUrl && <a className={`${pageStyles.button} ${listStyles.live}`} href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Visit the live ${project.name} project`}>Live project <span aria-hidden="true">↗</span></a>}
                      {project.sourceUrl && <a className={pageStyles.button} href={project.sourceUrl} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}>View on GitHub <span aria-hidden="true">↗</span></a>}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        {visible.length === 0 && <p className={styles.empty}>No projects in this category yet.</p>}
      </section>
      <section className={styles.cta}><div><h2>LET’S BUILD SOMETHING.</h2><p>Have an idea or a project in mind? Let’s start a conversation.</p></div><EditorialLink href="/contact" primary>GET IN TOUCH ↗</EditorialLink></section>
    </div>
  );
}
