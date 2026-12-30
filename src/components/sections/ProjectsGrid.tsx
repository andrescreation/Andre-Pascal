"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { ProjectCard } from "@/components/ui/ProjectCard";
import type { Project } from "@/content/schema";

const FILTERS = ["All", "Brand", "Product UI", "Web"] as const;
type Filter = (typeof FILTERS)[number];

const DESKTOP_PAGE_SIZE = 9;
const MOBILE_PAGE_SIZE = 6;

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Filter>("All");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DESKTOP_PAGE_SIZE);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const updateSize = () => {
      setPageSize(mq.matches ? DESKTOP_PAGE_SIZE : MOBILE_PAGE_SIZE);
    };
    updateSize();
    mq.addEventListener("change", updateSize);
    return () => mq.removeEventListener("change", updateSize);
  }, []);

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category.includes(active));

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const visible = filtered.slice(startIdx, startIdx + pageSize);

  function handleFilterChange(filter: Filter) {
    setActive(filter);
    setPage(1);
  }

  function handlePageChange(nextPage: number) {
    const clamped = Math.max(1, Math.min(nextPage, totalPages));
    setPage(clamped);
    containerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div ref={containerRef} className="mt-10 scroll-mt-24">
      <div
        className="flex flex-wrap justify-center gap-2"
        role="group"
        aria-label="Filter projects by category"
      >
        {FILTERS.map((filter) => {
          const isSelected = active === filter;
          return (
            <button
              key={filter}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleFilterChange(filter)}
              className={`min-h-[44px] rounded-[2px] px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                isSelected
                  ? "bg-[var(--ink)] text-[var(--paper)]"
                  : "border border-[var(--rule)] bg-transparent text-[var(--ink)] hover:border-[var(--ink)]"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <div
        data-testid="projects-grid"
        className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
      >
        {visible.map((project, idx) => (
          <ProjectCard
            key={project.slug}
            project={project}
            className="w-full"
            sizes="(max-width: 640px) 400px, (max-width: 768px) 92vw, 32vw"
            priority={idx === 0 && safePage === 1}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="mt-14 flex flex-col items-center gap-4 border-t border-[var(--rule)] pt-8">
          <nav
            aria-label="Projects pagination"
            data-testid="projects-pagination"
            className="flex flex-wrap items-center justify-center gap-2"
          >
            <button
              type="button"
              onClick={() => handlePageChange(safePage - 1)}
              disabled={safePage === 1}
              aria-label="Previous page"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[2px] border border-[var(--rule)] px-3.5 py-2 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            >
              <Icon name="arrow-left" size={16} />
              <span>Previous</span>
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => {
              const isCurrent = num === safePage;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => handlePageChange(num)}
                  aria-label={`Page ${num}`}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] px-3 py-2 font-mono-meta text-sm font-medium transition-colors cursor-pointer ${
                    isCurrent
                      ? "bg-[var(--ink)] text-[var(--paper)]"
                      : "border border-[var(--rule)] bg-transparent text-[var(--ink)] hover:border-[var(--ink)]"
                  }`}
                >
                  {num}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => handlePageChange(safePage + 1)}
              disabled={safePage === totalPages}
              aria-label="Next page"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[2px] border border-[var(--rule)] px-3.5 py-2 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            >
              <span>Next</span>
              <Icon name="arrow-right" size={16} />
            </button>
          </nav>

          <p
            data-testid="projects-pagination-status"
            className="font-mono-meta text-xs text-[var(--ink-muted)]"
          >
            Showing {startIdx + 1} to {startIdx + visible.length} of {filtered.length} · Page{" "}
            {safePage} of {totalPages}
          </p>
        </div>
      )}
    </div>
  );
}
