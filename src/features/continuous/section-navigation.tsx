"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const sections = ["about", "experiences", "projects", "services", "contact"];

/** Turns links to the separate pages into jumps within the continuous page. */
export function SectionNavigation() {
  const router = useRouter();

  useEffect(() => {
    const jump = (id: string) => {
      // Wait a frame, so a closing phone menu doesn't shift the destination.
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    };

    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link || link.target || link.origin !== location.origin) return;
      const name = link.pathname.slice(1);
      if (link.pathname !== "/" && !sections.includes(name)) return;

      event.preventDefault();
      const tab = new URLSearchParams(link.search).get("tab");
      const id = link.hash.slice(1) || name || "home";
      if (tab) router.replace(`/preview?tab=${tab}`, { scroll: false });
      jump(id);
    };

    const markCurrent = () => {
      let current = "";
      for (const id of sections) {
        const top = document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
        if (top <= innerHeight * 0.4) current = id;
      }
      document.querySelectorAll<HTMLAnchorElement>("#main-navigation .nav-item > a").forEach((link) => {
        if (link.pathname === `/${current}`) link.setAttribute("aria-current", "true");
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
  }, [router]);

  return null;
}
