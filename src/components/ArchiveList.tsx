import ArticleCard from "@/components/ArticleCard";
import type { Article } from "@/types/article";

interface ArchiveListProps {
  articles: Article[];
  emptyMessage?: string;
}

export default function ArchiveList({ articles, emptyMessage }: ArchiveListProps) {
  if (articles.length === 0) {
    return (
      <p className="border-t border-fence py-10 font-sans text-sm text-ink/60">
        {emptyMessage ?? "No articles found."}
      </p>
    );
  }

  return (
    <div className="border-t border-fence">
      {articles.map((article) => (
        <ArticleCard key={article.slug} article={article} />
      ))}
    </div>
  );
}
