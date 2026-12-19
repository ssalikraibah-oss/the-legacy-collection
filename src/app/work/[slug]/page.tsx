import { notFound } from "next/navigation";
import { workProjects } from "@/data/work";
import { ProjectDetailPage } from "@/components/Pages";

export function generateStaticParams() {
  return workProjects.map((project) => ({ slug: project.slug }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!workProjects.some((project) => project.slug === slug)) notFound();
  return <ProjectDetailPage slug={slug} />;
}
