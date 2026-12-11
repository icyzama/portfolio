import { PreviewImage } from "@/components/ui/preview-image";
import pageStyles from "@/components/ui/page-system.module.css";
import { projects, type Project } from "@/content/portfolio";
import styles from "./projects.module.css";

export function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  return (
    <article className={`${styles.project} ${wide ? styles.wide : ""}`}>
      {project.preview && (
        <figure className={styles.preview}>
          <PreviewImage
            src={project.preview.src}
            alt={project.preview.alt}
            sizes={wide ? "(max-width: 1100px) calc(100vw - 48px), 56vw" : "(max-width: 700px) calc(100vw - 48px), 46vw"}
            className={`${styles.previewImage} ${project.preview.cropTop ? styles.previewCropTop : ""}`}
            fill
          />
        </figure>
      )}
      <div className={styles.body}>
        <p className={styles.meta}>
          <span className={styles.number} aria-hidden="true">{String(projects.indexOf(project) + 1).padStart(2, "0")}</span>
          <span>{project.year} / {project.category}</span>
          {project.status && <span className={styles.status}>{project.status}</span>}
        </p>
        <h2>{project.name}</h2>
        {project.recognition !== "Personal Project" && <p className={styles.recognition}>{project.recognition}</p>}
        <p className={styles.description}>{project.description}</p>
        <ul className={styles.tools} aria-label="Skills and tools">
          {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        {(project.liveUrl || project.sourceUrl) && (
          <div className={styles.links}>
            {project.liveUrl && <a className={`${pageStyles.button} ${styles.live}`} href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Visit the live ${project.name} project`}>Live project <span aria-hidden="true">↗</span></a>}
            {project.sourceUrl && <a className={pageStyles.button} href={project.sourceUrl} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}>View on GitHub <span aria-hidden="true">↗</span></a>}
          </div>
        )}
      </div>
    </article>
  );
}
