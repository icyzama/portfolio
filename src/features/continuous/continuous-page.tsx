import { AboutPage } from "@/features/about/about-page";
import { ContactPage } from "@/features/contact/contact-page";
import { ExperiencesPage } from "@/features/experiences/experiences-page";
import { HomePage } from "@/features/home/home-page";
import { ProjectsPage } from "@/features/projects/projects-page";
import styles from "./continuous-page.module.css";
import { ScrollFocus } from "./scroll-focus";
import { Chapter, Journey } from "./story";
import { SectionNavigation } from "./section-navigation";

export function ContinuousPage() {
  return (
    <div className={styles.page}>
      <SectionNavigation />
      <ScrollFocus />
      <div id="home" data-section><HomePage /></div>
      <div id="about" data-section><Chapter id="about" /><AboutPage part="bio" /><Journey /></div>
      <div id="experiences" data-section><Chapter id="experiences" /><ExperiencesPage highlights /></div>
      <div id="skills" data-section><AboutPage part="skills" /></div>
      <div id="projects" data-section><Chapter id="projects" /><ProjectsPage featured /></div>
      <div id="contact" data-section><Chapter id="contact" /><ContactPage /></div>
    </div>
  );
}
