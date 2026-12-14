"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectSearch({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");

  const filtered = projects.filter((p) =>
    p.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search projects..."
        aria-label="Search projects"
        className="border rounded px-3 py-2 mb-4 w-full max-w-sm"
      />

      {filtered.length === 0 ? (
        <p>No projects found.</p>
      ) : (
        <ul className="space-y-2">
          {filtered.map((p) => (
            <li key={p.slug}>
              <Link href={`/projects/${p.slug}`} className="underline">
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
