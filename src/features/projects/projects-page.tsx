"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { PreviewImage } from "@/components/ui/preview-image";
import { Tags } from "@/components/ui/tags";
import { projects, type ProjectCategory } from "@/content/portfolio";

const filters: { value: ProjectCategory | "All"; label: string }[] = [
  { value: "All", label: "All projects" },
  { value: "University Project", label: "University" },
  { value: "Hackathon", label: "Hackathons" },
  { value: "Personal", label: "Personal" },
];

export function ProjectsPage() {
  const [category, setCategory] = useState<ProjectCategory | "All">("All");
  const visible = category === "All" ? projects : projects.filter((project) => project.category === category);
  return (
    <>
      <PageHeader title="Projects" description="Applications I’ve designed and built through university work, hackathons, and personal projects." />
      <section className="wrap" style={{ paddingBottom: "clamp(3.5rem, 7vw, 6.5rem)" }} aria-label="Project list">
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((filter) => (
            <button type="button" key={filter.value} aria-pressed={category === filter.value} onClick={() => setCategory(filter.value)}>
              {filter.label}
            </button>
          ))}
        </div>
        <div className="project-list">
          {visible.map((project) => (
            <article className="project" id={project.slug} key={project.slug}>
              {project.preview && (
                <figure className="shot">
                  <PreviewImage src={project.preview.src} alt={project.preview.alt} fill sizes="(max-width: 860px) calc(100vw - 40px), 580px" className={project.preview.cropTop ? "previewImage crop-top" : "previewImage"} />
                </figure>
              )}
              <div>
                <p className="meta">
                  {project.year}, {project.recognition}
                  {project.status && ` (${project.status.toLowerCase()})`}
                </p>
                <h2>{project.name}</h2>
                {project.subtitle && <p className="subtitle">{project.subtitle}</p>}
                <p className="muted">{project.description}</p>
                <Tags items={project.tags} />
                <div className="links">
                  {project.liveUrl && <a className="text-link" href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Visit the ${project.name} live site`}>Live site</a>}
                  {project.sourceUrl && <a className="text-link" href={project.sourceUrl} target="_blank" rel="noreferrer" aria-label={`View ${project.name} source code on GitHub`}>Source code</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
