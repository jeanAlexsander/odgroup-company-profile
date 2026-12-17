import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../data";

// This is only a link-safety stub, not the real case-study page.
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function WorkStub({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return (
    <main className="stub">
      <h1>{project.title}</h1>
      <p>Case-study pages are outside this layout study.</p>
      <Link href="/work">Back to work</Link>
    </main>
  );
}
