import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticlePage } from "../../components/article-page";
import { articles } from "../../components/article-data";

type ArticleRouteProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ArticleRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return { title: "Article not found | Archimedes SportHub" };
  return { title: `${article.title} | Archimedes SportHub`, description: article.summary };
}

export default async function NewsArticleRoute({ params }: ArticleRouteProps) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  return <ArticlePage article={article} />;
}
