"use client";
import { useSearchParams } from "next/navigation";
import { Suspense, useLayoutEffect, useState } from "react";
import { categories, projects } from "./data";
import { WorkGrid } from "./grid";

function CategoryFromUrl({ onChange }: { onChange: (category: string) => void }) {
  const requested = useSearchParams().get("category");

  useLayoutEffect(() => {
    const category = categories.find(({ slug }) => slug === requested);
    onChange(category?.slug ?? "featured");
  }, [onChange, requested]);

  return null;
}

export function FilteredWork() {
  const [active, setActive] = useState("featured");
  const items =
    active === "featured"
      ? projects
      : projects.filter((project) => project.categories.includes(active));
  return (
    <>
      {/* Read the URL without replacing the prerendered cards during hydration. */}
      <Suspense fallback={null}>
        <CategoryFromUrl onChange={setActive} />
      </Suspense>
      <WorkGrid items={items} active={active} />
    </>
  );
}
