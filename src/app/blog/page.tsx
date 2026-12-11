import { BlogPage } from "@/features/blog/blog-page";
// Reachable by URL but unlisted until posts are published.
export const metadata = { title: "Writing | Reynald Quijano", robots: { index: false } };
export default function Page() {
  return <BlogPage />;
}
