import styles from "./page-label.module.css";

export const pageLabels = {
  about: "01 / ABOUT",
  experiences: "02 / EXPERIENCES",
  projects: "03 / PROJECTS",
  contact: "04 / CONTACT",
  services: "05 / SERVICES",
  blog: "06 / BLOG",
} as const;

export function SectionLabel({ children }: { children: string }) {
  return <p className={styles.label}>{children}</p>;
}

export function PageLabel({ page }: { page: keyof typeof pageLabels }) {
  return <SectionLabel>{pageLabels[page]}</SectionLabel>;
}
