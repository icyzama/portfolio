import Image from "next/image";
import Link from "next/link";
import portrait from "../../../public/figma/about-img74051.png";
import { ContactCta } from "@/components/ui/contact-cta";
import { PreviewImage } from "@/components/ui/preview-image";
import { organizations, projects, services, workExperience } from "@/content/portfolio";

const roles = [
  ...workExperience.map((item) => ({
    name: item.company,
    role: item.role,
    period: item.period,
    summary: item.summary,
  })),
  ...organizations.slice(0, 2).map((item) => ({
    name: item.name,
    role: item.role,
    period: item.period,
    summary: item.description,
  })),
];

export function HomePage() {
  return (
    <>
      <section className="hero wrap" aria-label="Introduction">
        <div className="hero-copy">
          <h1>I build web applications, from interface to database.</h1>
          <p className="lead">
            I’m Reynald Quijano, a full-stack developer, IT intern, and fourth-year IT student in Manila.
            I’m open to job opportunities and freelance projects.
          </p>
          <div className="actions">
            <Link className="btn" href="/projects">View my projects</Link>
            <Link className="btn btn-outline" href="/contact">Get in touch</Link>
          </div>
        </div>
        <div className="portrait">
          <Image src={portrait} alt="Reynald Quijano" sizes="(max-width: 860px) calc(100vw - 40px), 420px" preload />
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="home-projects">
        <div className="wrap">
          <div className="section-head">
            <h2 id="home-projects">Selected projects</h2>
            <Link className="text-link" href="/projects">All projects</Link>
          </div>
          <div className="card-grid">
            {projects.slice(0, 3).map((project) => (
              <article className="project-card" key={project.slug}>
                {project.preview && (
                  <figure className="shot">
                    <PreviewImage src={project.preview.src} alt={project.preview.alt} fill sizes="(max-width: 860px) calc(100vw - 40px), 360px" className={project.preview.cropTop ? "crop-top" : undefined} />
                  </figure>
                )}
                <h3><Link href={`/projects#${project.slug}`}>{project.name}</Link></h3>
                <p className="muted">{project.subtitle}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="home-experience">
        <div className="wrap">
          <div className="section-head">
            <h2 id="home-experience">Experience and leadership</h2>
            <Link className="text-link" href="/experiences">Full experience</Link>
          </div>
          <div className="rows">
            {roles.map((item) => (
              <article className="row" key={item.name}>
                <p className="muted">{item.period}</p>
                <div>
                  <h3>{item.role}</h3>
                  <p className="role">{item.name}</p>
                  <p className="muted">{item.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="home-services">
        <div className="wrap">
          <div className="section-head">
            <h2 id="home-services">Freelance services</h2>
            <Link className="text-link" href="/services">About my services</Link>
          </div>
          <div className="card-grid">
            {services.map((service) => (
              <article key={service.name}>
                <h3>{service.name}</h3>
                <p className="muted" style={{ marginTop: "0.6rem" }}>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
