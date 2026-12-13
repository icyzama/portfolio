import { EditorialHero, EditorialTags, EditorialLink } from "@/components/ui/editorial";
import { services } from "@/content/portfolio";
import styles from "@/components/ui/editorial.module.css";
import { pageLabels } from "@/components/ui/page-label";
import pageStyles from "@/components/ui/page-system.module.css";
import { TitlePanel } from "@/components/ui/title-panel";

const STEPS = [
  { title: "Tell me your idea", text: "Send a message about what you need, even if it’s rough. I’ll reply with questions and a plan." },
  { title: "Design & build", text: "I share progress as I go, so you can give feedback early." },
  { title: "Launch", text: "Your site goes live, and I show you how to use and update it." },
];
// Real numbers from the owner's work.
const PROOF = [
  { value: "30", label: "pages rebuilt in React during my internship" },
  { value: "Top 15", label: "nationally at a hackathon" },
  { value: "5", label: "web projects built" },
];

/** Opens the contact form with the freelance reason and this service filled in. */
const contactFor = (service?: string) => `/contact?topic=project${service ? `&service=${encodeURIComponent(service)}` : ""}`;

/** On Home, Contact follows straight after, so the closing call to action is left out. */
export function ServicesPage({ featured = false }: { featured?: boolean }) {
  return (
    <div className={`${pageStyles.surface} focus-sections`}>
      <TitlePanel label="Services introduction">
        <EditorialHero label={pageLabels.services} title="GOT AN IDEA?" highlight="LET’S BUILD IT." description="I design and build websites and web apps that look good, work on every screen, and are easy for your customers to use." topics={["WEBSITES", "WEB APPS", "DASHBOARDS"]} className={styles.openingHero} />
      </TitlePanel>
      <div className={styles.serviceStrip}><p><span aria-hidden="true" />NOW TAKING FREELANCE PROJECTS — TELL ME WHAT YOU WANT TO BUILD</p><EditorialLink href={contactFor()} primary>START A PROJECT ↗</EditorialLink></div>
      <section className={`${styles.section} screen-panel`} aria-labelledby="services-title">
        <div className={styles.sectionHeading}><h2 id="services-title">WHAT I CAN BUILD FOR YOU</h2><span>PICK ONE, OR MIX AND MATCH</span></div>
        <div className={styles.grid}>
          {services.map((service, index) => (
            <article className={`${styles.card} ${styles.serviceCard}`} key={service.name}>
              <div className={styles.meta}><span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><span>WEB DEVELOPMENT</span></div>
              <h3>{service.name}</h3>
              <p className={styles.serviceAudience}><strong>Perfect for:</strong> {service.audience}</p>
              <p className={styles.description}>{service.description}</p>
              <ul className={styles.serviceIncludes} aria-label={`${service.name} includes`}>{service.includes.map((item) => <li key={item}>{item}</li>)}</ul>
              <EditorialTags items={service.tags} />
              <div className={styles.cardFooter}><EditorialLink href={contactFor(service.name)}>START THIS PROJECT ↗</EditorialLink></div>
            </article>
          ))}
        </div>
      </section>
      <section className={`${styles.section} ${styles.serviceProcess}`} aria-labelledby="process-title">
        <div className={styles.sectionHeading}><h2 id="process-title">HOW IT WORKS</h2><span>SIMPLE, NO TECH JARGON</span></div>
        <ol className={styles.processSteps}>{STEPS.map((step) => <li key={step.title}><strong>{step.title}</strong><span>{step.text}</span></li>)}</ol>
        <dl className={styles.proof}>{PROOF.map((item) => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
      </section>
      {!featured && <section className={styles.cta}><div><h2>READY WHEN YOU ARE.</h2><p>Tell me about your project. The first chat is just about your idea, with no commitment.</p></div><EditorialLink href={contactFor()} primary>START A PROJECT ↗</EditorialLink></section>}
    </div>
  );
}
