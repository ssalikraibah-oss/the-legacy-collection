import { notFound } from "next/navigation";
import { services } from "@/data/services";
import { ServiceDetailPage } from "@/components/Pages";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!services.some((service) => service.slug === slug)) notFound();
  return <ServiceDetailPage slug={slug} />;
}
