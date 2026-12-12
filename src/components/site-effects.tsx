"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

export function SiteEffects() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const revealObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (
              !media.matches &&
              !document.documentElement.classList.contains("motion-paused")
            )
              entry.target.animate(
                [
                  { opacity: 0, transform: "translateY(18px)" },
                  { opacity: 1, transform: "translateY(0)" },
                ],
                { duration: 650, easing: "cubic-bezier(.2,.65,.3,1)" },
              );
            revealObserver.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((el) => {
      if (!media.matches) revealObserver.observe(el);
    });
    const motionObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) =>
          entry.target.classList.toggle(
            "outside-viewport",
            !entry.isIntersecting,
          ),
        ),
      { rootMargin: "100px" },
    );
    document
      .querySelectorAll(".hero-main,.phone-composition")
      .forEach((el) => motionObserver.observe(el));
    let frame = 0;
    const update = () => {
      const total = document.documentElement.scrollHeight - innerHeight;
      document.documentElement.style.setProperty(
        "--reading-progress",
        String(total > 0 ? scrollY / total : 0),
      );
      frame = 0;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    update();
    const hero = document.querySelector<HTMLElement>(".hero");
    const move = (event: PointerEvent) => {
      if (
        media.matches ||
        event.pointerType !== "mouse" ||
        document.documentElement.classList.contains("motion-paused")
      )
        return;
      const bounds = hero?.getBoundingClientRect();
      if (!bounds || !hero) return;
      hero.style.setProperty(
        "--tilt-y",
        (event.clientX / bounds.width - 0.5) * 8 + "deg",
      );
      hero.style.setProperty(
        "--tilt-x",
        (0.5 - (event.clientY - bounds.top) / bounds.height) * 5 + "deg",
      );
    };
    const reset = () => {
      hero?.style.removeProperty("--tilt-x");
      hero?.style.removeProperty("--tilt-y");
    };
    hero?.addEventListener("pointerleave", reset);
    hero?.addEventListener("pointermove", move, { passive: true });
    const visibility = () => {
      document.documentElement.classList.toggle("page-hidden", document.hidden);
    };
    document.addEventListener("visibilitychange", visibility);
    return () => {
      revealObserver.disconnect();
      motionObserver.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      hero?.removeEventListener("pointermove", move);
      hero?.removeEventListener("pointerleave", reset);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  function toggle() {
    document.documentElement.classList.toggle("motion-paused", !paused);
    setPaused(!paused);
  }
  return (
    <>
      <div className="reading-progress" aria-hidden="true" />
      <button
        className="motion-toggle"
        aria-label={
          paused ? "Retomar animações do site" : "Pausar animações do site"
        }
        aria-pressed={paused}
        onClick={toggle}
      >
        {paused ? <Play size={13} /> : <Pause size={13} />}
        <span>{paused ? "Retomar animações" : "Pausar animações"}</span>
      </button>
    </>
  );
}
