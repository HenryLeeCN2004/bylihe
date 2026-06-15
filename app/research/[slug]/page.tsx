import { notFound } from "next/navigation";
import ResearchDetailContent from "@/components/ResearchDetailContent";
import { getResearchBySlug, researchItems } from "@/app/data/research";
import { t } from "@/app/data/site";

type ResearchPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return researchItems.map((item) => ({
    slug: item.slug
  }));
}

export async function generateMetadata({ params }: ResearchPageProps) {
  const { slug } = await params;
  const item = getResearchBySlug(slug);

  if (!item) {
    return {
      title: "Research Not Found | Henry Lee"
    };
  }

  return {
    title: `${t(item.title, "en")} | Henry Lee Research`,
    description: t(item.abstract, "en")
  };
}

export default async function ResearchDetailPage({ params }: ResearchPageProps) {
  const { slug } = await params;
  const item = getResearchBySlug(slug);

  if (!item) notFound();

  return <ResearchDetailContent item={item} />;
}
