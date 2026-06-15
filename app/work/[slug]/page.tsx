import { notFound } from "next/navigation";
import WorkDetailContent from "@/components/WorkDetailContent";
import { t } from "@/app/data/site";
import { getWorkBySlug, works } from "@/app/data/works";

type WorkPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return works.map((work) => ({
    slug: work.slug
  }));
}

export async function generateMetadata({ params }: WorkPageProps) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);

  if (!work) {
    return {
      title: "Work Not Found | Henry Lee"
    };
  }

  return {
    title: `${t(work.title, "en")} | Henry Lee`,
    description: t(work.description, "en")
  };
}

export default async function WorkDetailPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);

  if (!work) notFound();

  return <WorkDetailContent work={work} />;
}
