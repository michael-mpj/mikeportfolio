import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { getBlogData } from "./blog.data";

export function BlogPage() {
  const { t } = useTranslation();
  const { blogCategories, blogDetail, blogListHero, blogPosts } = getBlogData();
  const featuredPost = blogPosts[0];

  return (
    <div className="stack-24">
      <section className="bl-hero">
        <p className="eyebrow">{blogListHero.eyebrow}</p>
        <h1>{blogListHero.title}</h1>
        <p className="bl-hero-copy">
          Insights from product, growth, and engineering teams to help ship better experiences.
        </p>
      </section>

      <section className="bl-featured">
        <p className="eyebrow">{t("blogFeaturedArticle")}</p>
        <h2>{featuredPost.title}</h2>
        <p className="bl-meta">
          {featuredPost.category} • By {featuredPost.author} • {featuredPost.date}
        </p>
        <p>{featuredPost.excerpt}</p>
        <Link to="/blog/details" className="button">
          {t("blogReadFeaturedStory")}
        </Link>
      </section>

      <section className="bl-section">
        <div className="bl-layout">
          <div className="bl-posts">
            {blogPosts.map((post) => (
              <article key={post.id} className="bl-card">
                <p className="bl-meta">
                  {post.category} • By {post.author} • {post.date}
                </p>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <div className="bl-actions">
                  <Link to="/blog/details" className="button button-secondary">
                    {t("blogReadArticle")}
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <aside className="bl-sidebar">
            <article className="bl-card">
              <h3>{t("blogCategoriesTitle")}</h3>
              <ul className="bl-list">
                {blogCategories.map((category) => (
                  <li key={category.label}>
                    <span>{category.label}</span>
                    <span>{category.count}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article className="bl-card">
              <h3>{t("blogLatestTopic")}</h3>
              <p>{blogDetail.title}</p>
              <Link to="/blog/details" className="button">
                {t("blogOpenDetails")}
              </Link>
            </article>
          </aside>
        </div>
      </section>
    </div>
  );
}
