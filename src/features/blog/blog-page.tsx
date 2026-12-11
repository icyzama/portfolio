import { PageHeader } from "@/components/ui/page-header";
import { upcomingPosts } from "@/content/portfolio";
import { profile } from "@/content/profile";

export function BlogPage() {
  return (
    <>
      <PageHeader title="Writing" description="I’m preparing notes on projects, development, and community leadership. These are the topics I’m working on." />
      <section className="wrap" style={{ paddingBottom: "clamp(3.5rem, 7vw, 6.5rem)" }} aria-label="Planned topics">
        <div className="rows">
          {upcomingPosts.map((post) => (
            <article className="row" key={post.title}>
              <p className="muted">{post.category}</p>
              <h2 style={{ fontSize: "1.3rem" }}>{post.title}</h2>
            </article>
          ))}
        </div>
        <p style={{ marginTop: "2rem" }}>
          <a className="text-link" href={`mailto:${profile.email}?subject=Blog%20topic%20suggestion`}>Suggest a topic by email</a>
        </p>
      </section>
    </>
  );
}
