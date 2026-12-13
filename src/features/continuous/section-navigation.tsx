"use client";

import { useEffect } from "react";

const sections = ["about", "experiences", "skills", "projects", "services", "contact"];
const experienceTabs: Record<string, string> = {
  orgs: "organizations-title",
  internships: "internship-title",
};

/** Turns links to the separate pages into jumps within the continuous page. */
export function SectionNavigation() {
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
      if (name === "contact" && link.search) dispatchEvent(new CustomEvent("contact-prefill", { detail: link.search }));
      jump(id);
    };

    const markCurrent = () => {
      let current = "";
      for (const id of sections) {
        const top = document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
        if (top <= innerHeight * 0.4) current = id;
      }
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

  return null;
}
