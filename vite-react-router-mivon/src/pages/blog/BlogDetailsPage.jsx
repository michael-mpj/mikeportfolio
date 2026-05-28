import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { getBlogData } from "./blog.data";

export function BlogDetailsPage() {
  const { t } = useTranslation();
  const { blogDetail } = getBlogData();
  const estimatedReadMinutes = Math.max(
    2,
    Math.round(blogDetail.paragraphs.join(" ").split(/\s+/).filter(Boolean).length / 180),
  );

  return (
    <div className="stack-24">
      <section className="bl-hero">
        <p className="eyebrow">{blogDetail.eyebrow}</p>
        <h1>{blogDetail.title}</h1>
        <p className="bl-hero-copy">
          Deep-dive perspective and practical takeaways from the latest design and technology
          conversations.
        </p>
        <p className="bl-meta">
          By {blogDetail.author} • {blogDetail.published} • {blogDetail.comments} comments
        </p>
        <div className="bl-tags bl-tags-compact">
          <span>
            {estimatedReadMinutes} {t("blogReadMinutes")}
          </span>
          <span>{blogDetail.comments} comments</span>
          <span>
            {blogDetail.tags.length} {t("blogTopicTags")}
          </span>
        </div>
      </section>

      <section className="bl-section">
        <article className="bl-card bl-detail-card">
          <p className="bl-lead">
            Smart teams use editorial content to align product, narrative, and measurable growth.
          </p>

          {blogDetail.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <div className="bl-tags">
            {blogDetail.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          <div className="bl-actions">
            <Link to="/blog" className="button button-secondary">
              {t("blogBackToList")}
            </Link>
          </div>
        </article>
      </section>
    </div>
  );
}
