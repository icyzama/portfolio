"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { chapters } from "./story";
import styles from "./story.module.css";

const sections = ["about", "experiences", "skills", "projects", "contact"];
const experienceTabs: Record<string, string> = {
  orgs: "organizations-title",
  internships: "internship-title",
};

/** Turns links to the separate pages into jumps within the continuous page, and shows the current chapter. */
export function SectionNavigation() {
  const [section, setSection] = useState("");

  useEffect(() => {
    const jump = (id: string) => {
      // Wait briefly, so a closing phone menu doesn't shift the destination.
      setTimeout(() => document.getElementById(id)?.scrollIntoView(), 100);
    };

    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link || link.target || "fullPage" in link.dataset || link.origin !== location.origin) return;
      const name = link.pathname.slice(1);
      if (link.pathname !== "/" && link.pathname !== location.pathname && !sections.includes(name)) return;

      const tab = new URLSearchParams(link.search).get("tab");
      const id = link.hash.slice(1) || experienceTabs[tab ?? ""] || name || "home";
      if (tab && !experienceTabs[tab]) return;
      event.preventDefault();
      jump(id);
    };

    const markCurrent = () => {
      let current = "";
      for (const id of sections) {
        const top = document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
        if (top <= innerHeight * 0.4) current = id;
      }
      setSection(current);
      document.querySelectorAll<HTMLAnchorElement>("#main-navigation .nav-item > a").forEach((link) => {
        // Skills are part of About in the menu.
        if (link.pathname === (current === "skills" ? "/about" : `/${current}`)) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    };

    // Capture runs before Next.js handles the link, which then skips its own navigation.
    document.addEventListener("click", onClick, true);
    addEventListener("scroll", markCurrent, { passive: true });
    markCurrent();
    return () => {
      document.removeEventListener("click", onClick, true);
      removeEventListener("scroll", markCurrent);
      document.querySelectorAll("#main-navigation [aria-current='true']").forEach((link) => link.removeAttribute("aria-current"));
    };
  }, []);

  // Skills belong to the Experience chapter.
  const currentChapter = section === "skills" ? "experiences" : section;
  if (!section) return null;
  // Rendered in the body, because a moving ancestor would stop it staying in place.
  return createPortal(
    <nav className={styles.rail} aria-label="Chapters">
      {chapters.map((chapter, index) => (
        <a key={chapter.id} href={`#${chapter.id}`} aria-current={currentChapter === chapter.id ? "true" : undefined}>
          <i aria-hidden="true" />
          <span>{index + 1}. {chapter.title}</span>
        </a>
      ))}
    </nav>,
    document.body,
  );
}
