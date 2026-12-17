import Link from "next/link";
import type { Project } from "./data";
import { categories, projects } from "./data";
import { WorkCard } from "./card";

export function WorkGrid({
  items = projects,
  active = "featured",
}: {
  items?: Project[];
  active?: string;
}) {
  return (
    <>
      <div
        className="categories" data-reveal="up"
        id="categories"
        role="navigation"
        aria-label="Work categories"
      >
        {categories.map((category) => (
          <Link
            key={category.slug}
            scroll={false}
            href={
              category.slug === "featured"
                ? "/work"
                : `/work?category=${category.slug}`
            }
            aria-current={category.slug === active ? "page" : undefined}
            className={category.slug === active ? "is-active" : undefined}
          >
            {category.label}
          </Link>
        ))}
      </div>
      <div key={active} className="work-grid" id="work-grid">
        {items.map((project, index) => (
          <WorkCard key={project.slug} project={project} index={index} />
        ))}
      </div>
      {items.length === 0 && (
        <p className="work-empty">No featured projects in this category yet.</p>
      )}
    </>
  );
}
