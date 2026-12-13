"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { PreviewImage } from "@/components/ui/preview-image";
import { Carousel } from "@/components/ui/carousel";
import { Asset } from "@/components/ui/design";
import { EditorialHero, EditorialTags, EditorialLink } from "@/components/ui/editorial";
import { projects, type Project } from "@/content/portfolio";
import styles from "@/components/ui/editorial.module.css";
import { Mascot, type MascotLine } from "@/components/ui/mascot";
import { pageLabels } from "@/components/ui/page-label";
import pageStyles from "@/components/ui/page-system.module.css";
import { TitlePanel } from "@/components/ui/title-panel";

const categories = ["All", "Hackathon", "University Project", "Personal"];
const categoryLabels = ["All Projects", "Hackathons", "University Projects", "Personal Projects"];
const MESSAGES: MascotLine[] = [
  ["Which one’s your favorite?", "wave"],
  ["No bugs left. I ate them!", "dance"],
  ["I sniffed out every bug!", "sniff"],
  ["Build something with us!", "hop"],
];

export function ProjectsPage({ featured = false }: { featured?: boolean }) {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const spotlight = projects.find((project) => project.spotlight);
  const matching = category === "All" ? projects.filter((project) => project !== spotlight) : projects.filter((project) => project.category === category);
  const visible = featured ? projects.filter((project) => project !== spotlight) : matching;
  function show(project: Project) {
    setSelected(project);
    dialog.current?.showModal();
  }
  const cards = visible.map((project) => (
      <article className={styles.card} key={project.slug}>
        <div className={styles.meta}><span className={styles.number} aria-hidden="true">{String(projects.indexOf(project) + 1).padStart(2, "0")}</span><span>{project.year}<br />{project.category}</span></div>
        <p className={styles.recognition}>{project.icon && <Asset src={project.icon} width={14} />}{project.recognition}</p>
        {project.status && <p className={styles.status}>{project.status}</p>}
        <h2>{project.name}</h2>
        {project.subtitle && <p className={styles.fullTitle}>{project.subtitle}</p>}
        <p className={styles.description}>{project.description}</p>
        {project.preview && (
          <figure className={styles.projectPreview}>
            <div
              aria-hidden="true"
              className={styles.previewBackdrop}
              style={{ backgroundImage: project.preview.blurDataURL ? `url(${project.preview.blurDataURL})` : undefined }}
            />
            <PreviewImage
              src={project.preview.src}
              alt={project.preview.alt}
              sizes={featured ? "(max-width: 700px) calc(100vw - 96px), 440px" : category === "All" ? "(max-width: 700px) calc(100vw - 96px), (max-width: 970px) 40vw, (max-width: 1300px) 27vw, 20vw" : "(max-width: 700px) calc(100vw - 96px), 300px"}
              className={`${styles.previewImage} ${project.preview.zoom ? styles.previewZoom : ""} ${project.preview.cropTop ? styles.previewCropTop : ""}`}
              fill
            />
            {/* Covers the still picture, except for visitors who prefer reduced motion. */}
            {project.preview.motionSrc && <Image className={styles.previewMotion} src={project.preview.motionSrc} alt="" fill loading="lazy" unoptimized />}
          </figure>
        )}
        <EditorialTags items={project.tags} />
        <div className={styles.cardFooter}><button type="button" className={pageStyles.button} onClick={() => show(project)} aria-haspopup="dialog">VIEW PROJECT <span aria-hidden="true">↗</span></button></div>
      </article>
    ));
  return (
    <div className={`${pageStyles.surface} focus-sections`}>
      <TitlePanel label="Projects introduction">
        <EditorialHero label={pageLabels.projects} title="SELECTED" highlight="WORK." description="Interfaces, applications, and ideas built through university projects and hackathons." topics={["WEB", "AI", "TEAMWORK"]} className={styles.openingHero} />
      </TitlePanel>
      {spotlight?.spotlight && spotlight.preview && (
        <div className={styles.spotlightWrap}>
        <section className={styles.spotlight} aria-labelledby="spotlight-title">
          <figure className={styles.spotlightPreview}>
            <PreviewImage src={spotlight.preview.src} alt={spotlight.preview.alt} sizes="(max-width: 900px) calc(100vw - 96px), 40vw" className={styles.previewImage} fill />
            {spotlight.preview.motionSrc && <Image className={styles.previewMotion} src={spotlight.preview.motionSrc} alt="" fill loading="lazy" unoptimized />}
          </figure>
          <div className={styles.spotlightCopy}>
            <p className={styles.spotlightLabel}>★ FEATURED · {spotlight.year} · {spotlight.status}</p>
            <h2 id="spotlight-title">{spotlight.name}</h2>
            <p className={styles.fullTitle}>{spotlight.subtitle}</p>
            <p className={styles.spotlightPitch}>{spotlight.spotlight.pitch}</p>
            <ol className={styles.spotlightSteps} aria-label="How it works">
              {spotlight.spotlight.steps.map((step) => <li key={step.title} title={step.text}>{step.title}</li>)}
            </ol>
            <dl className={styles.spotlightResults}>
              {spotlight.spotlight.results.map((result) => <div key={result.label}><dt>{result.label}</dt><dd>{result.value}</dd></div>)}
            </dl>
            <div className={styles.spotlightActions}>
              {spotlight.sourceUrl && <a className={pageStyles.button} href={spotlight.sourceUrl} target="_blank" rel="noreferrer">VIEW ON GITHUB <span aria-hidden="true">↗</span></a>}
              <button type="button" className={pageStyles.button} onClick={() => show(spotlight)} aria-haspopup="dialog">DETAILS</button>
            </div>
          </div>
        </section>
        </div>
      )}
      {!featured && <div className={`${styles.filters} ${styles.projectTabs}`} role="tablist" aria-label="Project categories">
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
      </div>}
      <section id="projects-panel" className={`${styles.section} screen-panel`} {...(featured ? { "aria-label": "Featured projects" } : { role: "tabpanel", "aria-labelledby": `project-tab-${categories.indexOf(category)}` })}>
        {featured
          ? <Carousel label="Featured projects" focus start={1}>{cards}</Carousel>
          : <div className={`${styles.grid} ${category !== "All" ? styles.compactProjectGrid : ""}`}>{cards}</div>}
        {visible.length === 0 && <p className={styles.empty}>No projects in this category yet.</p>}
        {featured && <p className={styles.seeAll}><Link className={pageStyles.button} href="/projects" data-full-page>SEE ALL {projects.length} PROJECTS →</Link></p>}
      </section>
      {!featured && <section className={`${styles.cta} ${styles.ctaMascot}`}><Mascot className={styles.mascot} outfit="headphones" messages={MESSAGES} /><div><h2>LET’S BUILD SOMETHING.</h2><p>Have an idea or a project in mind? Let’s start a conversation.</p></div><EditorialLink href="/contact" primary>GET IN TOUCH ↗</EditorialLink></section>}
      <dialog ref={dialog} className={styles.dialog} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }} aria-labelledby="project-dialog-title">
        <div className={styles.dialogHeader}><p className={styles.eyebrow}>PROJECT DETAILS</p><button type="button" className={pageStyles.button} onClick={() => dialog.current?.close()} aria-label="Close project details">CLOSE ×</button></div>
        {selected && (
          <>
            <p className={styles.recognition}>{selected.recognition}</p>
            <h2 id="project-dialog-title">{selected.fullTitle ?? selected.name}</h2>
            <p className={styles.eyebrow}>{selected.year} / {selected.category}</p>
            {selected.status && <p className={styles.status}>{selected.status}</p>}
            <p className={styles.description} style={{ marginTop: 18 }}>{selected.description}</p>
            <EditorialTags items={selected.tags} />
            {(selected.liveUrl || selected.sourceUrl) && (
              <div className={styles.dialogActions}>
                {selected.liveUrl && (
                  <a className={pageStyles.button} href={selected.liveUrl} target="_blank" rel="noreferrer">
                    LIVE PROJECT &#8599;
                  </a>
                )}
                {selected.sourceUrl && (
                  <a className={pageStyles.button} href={selected.sourceUrl} target="_blank" rel="noreferrer">
                    VIEW ON GITHUB &#8599;
                  </a>
                )}
              </div>
            )}
          </>
        )}
      </dialog>
    </div>
  );
}
