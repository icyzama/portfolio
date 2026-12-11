import { profile } from "@/content/profile";
import styles from "./story.module.css";

export const chapters = [
  { id: "about", title: "The beginning", line: "In 2023, I was making posters for a student developer club." },
  { id: "experiences", title: "The work", line: "From posters, I moved on to leading teams and shipping real code." },
  { id: "projects", title: "The builds", line: "Here’s what I made with everything I learned." },
  { id: "contact", title: "The next chapter", line: `I graduate in ${profile.expectedGraduation}. Want to be part of what’s next?` },
];

// Every stop comes from the work history in src/content/portfolio.ts.
const journey = [
  { year: "2023", title: "The designer", text: "Made posters and videos for Google Developers on Campus." },
  { year: "2024", title: "The teammate", text: "Reached the national top 15 with Kuryentech, and spoke at AWS workshops." },
  { year: "2025", title: "The leader", text: "Became CEO of an AWS Learning Club with 90+ members." },
  { year: "2026", title: "The developer", text: "Built web apps at NexVision, and now at Upturn." },
  { year: "2027", title: "The graduate", text: "Finishing in September, aiming for web, AI, and DevOps." },
];

export function Chapter({ id }: { id: string }) {
  const index = chapters.findIndex((chapter) => chapter.id === id);
  const chapter = chapters[index];
  return (
    <div className={styles.chapter}>
      <p className={styles.label}><span>Chapter {index + 1}</span> {chapter.title}</p>
      <p className={styles.line}>{chapter.line}</p>
    </div>
  );
}

export function Journey() {
  return (
    <section className={styles.journey} aria-labelledby="journey-title">
      <h2 id="journey-title">HOW I GOT <span>HERE.</span></h2>
      <ol>
        {journey.map((stop) => (
          <li key={stop.year}>
            <p className={styles.year}>{stop.year}</p>
            <h3>{stop.title}</h3>
            <p>{stop.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
