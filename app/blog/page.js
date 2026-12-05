import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { getAllPosts, formatDate } from "../lib/posts";

export const metadata = {
  title: "Blog: AI UGC Ads, Creative Testing & AI Video Tools | Rebalflow",
  description:
    "Practical guides on AI UGC ads, short-form ad creative, platform rules and AI video tools, written from real client work.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Rebalflow Blog",
    description: "Practical guides on AI UGC ads, creative testing and AI video tools.",
    url: "/blog",
    type: "website",
    siteName: "Rebalflow",
  },
};

export default function BlogIndex() {
  const posts = getAllPosts();
  return (
    <>
      <SiteHeader />
      <main>
        <section className="page-hero">
          <div className="container">
            <nav className="crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a> <span>/</span> <span>Blog</span>
            </nav>
            <span className="pill">Blog</span>
            <h1>Notes on AI ads that actually work</h1>
            <p className="lead">
              What we’re learning about AI UGC ads, short-form creative and the tools behind them. Written for people
              who run ads, not people who write about them.
            </p>
          </div>
        </section>
        <section className="container" style={{ paddingBottom: 90 }}>
          {posts.length === 0 ? (
            <p className="lead">First article coming soon.</p>
          ) : (
            <div className="post-grid">
              {posts.map((p) => (
                <a key={p.slug} href={`/blog/${p.slug}`} className="post-card">
                  {p.image && <img src={p.image} alt={p.imageAlt} loading="lazy" />}
                  <div className="post-card-body">
                    <div className="post-meta">
                      {formatDate(p.date)} · {p.minutes} min read
                    </div>
                    <h2>{p.title}</h2>
                    <p>{p.description}</p>
                    <span className="card-link">Read article →</span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
