"use client";

import { useEffect, useState } from "react";
import { copy, filled, heroImage, type Project } from "@/content/site";

export function MinorCarousel({ items }: { items: Project[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || items.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % items.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [paused, items.length]);

  const project = items[index];
  if (!project) return null;
  const image = heroImage(project);
  const tags = project.stack.filter(filled);

  return (
    <div
      className="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <h3 className="section-title">{copy.minorTitle}</h3>
      <article className="carousel-frame" aria-live="polite">
        {image ? (
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
          />
        ) : null}
        <h4 className="project-title">{project.name}</h4>
        {filled(project.subheading) ? (
          <p className="project-sub">{project.subheading}</p>
        ) : null}
        <p className="project-desc">{project.summary}</p>
        {tags.length > 0 ? (
          <ul className="tags">
            {tags.map((tag) => (
              <li className="tag" key={tag}>
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
      </article>
      {items.length > 1 ? (
        <div className="carousel-controls">
          <button
            type="button"
            aria-label={copy.previous}
            onClick={() =>
              setIndex((current) => (current - 1 + items.length) % items.length)
            }
          >
            ‹
          </button>
          <button
            type="button"
            aria-label={copy.next}
            onClick={() => setIndex((current) => (current + 1) % items.length)}
          >
            ›
          </button>
        </div>
      ) : null}
    </div>
  );
}
