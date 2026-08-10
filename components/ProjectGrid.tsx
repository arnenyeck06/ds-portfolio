"use client";

import { useMemo, useState } from "react";
import type { Project } from "@/lib/projects";
import ProjectCard from "./ProjectCard";

const ALL = "All";

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const categories = useMemo(
    () => [ALL, ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects],
  );
  const [active, setActive] = useState<string>(ALL);

  const filtered = active === ALL ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
              active === c
                ? "border-accent bg-accent-soft text-accent"
                : "border-border bg-surface text-muted hover:text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </div>
  );
}
