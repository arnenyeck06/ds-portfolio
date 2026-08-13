"use client";

import { useState } from "react";
import type { Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const [status, setStatus] = useState(project.status);

  return (
    <article className="group relative flex flex-col gap-4 rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/50">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-foreground">{project.title}</h3>
          <p className="mt-1 text-sm text-accent">{project.tagline}</p>
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as Project["status"])}
          aria-label={`${project.title} status`}
          className={`shrink-0 cursor-pointer rounded-full border px-2.5 py-1 text-mono text-[11px] uppercase tracking-wide outline-none ${
            status === "Complete"
              ? "border-accent/30 bg-accent-soft text-accent"
              : "border-border bg-surface-2 text-muted"
          }`}
        >
          <option value="Complete">Complete</option>
          <option value="Incomplete">Incomplete</option>
        </select>
      </div>

      <p className="text-sm leading-relaxed text-muted">{project.description}</p>

      <ul className="flex flex-col gap-1.5 text-sm text-foreground/90">
        {project.highlights.map((h) => (
          <li key={h} className="flex gap-2">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
            <span>{h}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap gap-2 pt-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="text-mono rounded-md border border-border bg-surface-2 px-2 py-1 text-[11px] text-muted"
          >
            {t}
          </span>
        ))}
      </div>

      <a
        href={project.repo}
        target="_blank"
        rel="noreferrer"
        className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent"
      >
        View on GitHub
        <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
          →
        </span>
      </a>
    </article>
  );
}
