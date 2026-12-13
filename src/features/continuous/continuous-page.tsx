import { AboutPage } from "@/features/about/about-page";
import { ContactPage } from "@/features/contact/contact-page";
import { ExperiencesPage } from "@/features/experiences/experiences-page";
import { HomePage } from "@/features/home/home-page";
import { ProjectsPage } from "@/features/projects/projects-page";
import { ServicesPage } from "@/features/services/services-page";
import styles from "./continuous-page.module.css";
import { ScrollFocus } from "./scroll-focus";
import { SectionNavigation } from "./section-navigation";

export function ContinuousPage() {
  return (
    <div className={styles.page}>
      <SectionNavigation />
      <ScrollFocus />
      <div id="home" data-section><HomePage /></div>
      <div id="about" data-section><AboutPage part="bio" /></div>
      <div id="experiences" data-section><ExperiencesPage highlights /></div>
      <div id="skills" data-section><AboutPage part="skills" /></div>
      <div id="projects" data-section><ProjectsPage featured /></div>
      <div id="services" data-section><ServicesPage featured /></div>
      <div id="contact" data-section><ContactPage /></div>
    </div>
  );
}
