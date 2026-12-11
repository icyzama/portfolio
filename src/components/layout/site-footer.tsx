import Link from "next/link";
import { profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>© 2026 {profile.name}</p>
        <nav aria-label="Footer">
          <Link href="/contact">Contact</Link>
          <a href={profile.github}>GitHub</a>
          <a href={profile.linkedin}>LinkedIn</a>
        </nav>
      </div>
    </footer>
  );
}
