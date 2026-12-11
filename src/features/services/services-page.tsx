import { ContactCta } from "@/components/ui/contact-cta";
import { PageHeader } from "@/components/ui/page-header";
import { Tags } from "@/components/ui/tags";
import { services } from "@/content/portfolio";

export function ServicesPage() {
  return (
    <>
      <PageHeader title="Freelance services" description="Responsive websites and full-stack applications, designed around what your project needs." />
      <section className="wrap" style={{ paddingBottom: "clamp(3.5rem, 7vw, 6.5rem)" }} aria-label="Services">
        <div className="rows services">
          {services.map((service) => (
            <article className="row" key={service.name}>
              <h2>{service.name}</h2>
              <div>
                <p>{service.description}</p>
                <Tags items={service.tags} />
              </div>
            </article>
          ))}
        </div>
      </section>
      <ContactCta />
    </>
  );
}
