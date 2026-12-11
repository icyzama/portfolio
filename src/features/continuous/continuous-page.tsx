import { AboutPage } from "@/features/about/about-page";
import { ContactPage } from "@/features/contact/contact-page";
import { ExperiencesPage } from "@/features/experiences/experiences-page";
import { HomePage } from "@/features/home/home-page";
import { ProjectsPage } from "@/features/projects/projects-page";
import { ServicesPage } from "@/features/services/services-page";
import styles from "./continuous-page.module.css";
import { SectionNavigation } from "./section-navigation";

export function ContinuousPage({ tab }: { tab?: string }) {
  return (
    <div className={styles.page}>
      <SectionNavigation />
      <div id="home" data-section><HomePage /></div>
      <div id="about" data-section><AboutPage /></div>
      {/* Internships lead here: they are the shortest tab and the most recent work. */}
      <div id="experiences" data-section><ExperiencesPage tab={tab ?? "internships"} basePath="/preview" /></div>
      <div id="projects" data-section><ProjectsPage /></div>
      <div id="services" data-section><ServicesPage /></div>
      <div id="contact" data-section><ContactPage /></div>
    </div>
  );
}
