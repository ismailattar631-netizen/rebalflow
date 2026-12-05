import { notFound } from "next/navigation";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import { getAllPosts, getPost, renderMarkdown, formatDate } from "../../lib/posts";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  const url = `/blog/${p.slug}`;
  return {
    title: `${p.title} | Rebalflow`,
    description: p.description,
    alternates: { canonical: url },
    authors: [{ name: p.author }],
    openGraph: {
      title: p.title,
      description: p.description,
      url,
      type: "article",
      siteName: "Rebalflow",
      publishedTime: p.date,
      modifiedTime: p.updated || p.date,
      ...(p.image ? { images: [{ url: p.image, alt: p.imageAlt }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: p.title,
      description: p.description,
      ...(p.image ? { images: [p.image] } : {}),
    },
  };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();

  const url = `https://rebalflow.com/blog/${p.slug}`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: p.title,
      description: p.description,
      datePublished: p.date,
      dateModified: p.updated || p.date,
      author: { "@type": "Person", name: p.author, url: "https://rebalflow.com/about" },
      publisher: { "@type": "Organization", name: "Rebalflow", url: "https://rebalflow.com" },
      mainEntityOfPage: url,
      ...(p.image ? { image: `https://rebalflow.com${p.image}` } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://rebalflow.com" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://rebalflow.com/blog" },
        { "@type": "ListItem", position: 3, name: p.title, item: url },
      ],
    },
  ];

  const more = getAllPosts()
    .filter((x) => x.slug !== p.slug)
    .slice(0, 3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SiteHeader />
      <main>
        <section className="page-hero">
          <div className="container narrow">
            <nav className="crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a> <span>/</span> <a href="/blog">Blog</a>
            </nav>
            <h1>{p.title}</h1>
            <p className="lead">{p.description}</p>
            <div className="post-meta">
              By <a href="/about">{p.author}</a> · {formatDate(p.date)}
              {p.updated && p.updated !== p.date ? ` · Updated ${formatDate(p.updated)}` : ""} · {p.minutes} min read
            </div>
          </div>
        </section>

        <article
          className="container narrow prose post-body"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(p.content) }}
        />

        <section className="container narrow">
          <div className="cta-box" style={{ marginBottom: 70 }}>
            <h2>Need AI UGC ads for your product?</h2>
            <p>We make creator-style video ads, product videos and prompt packs for brands.</p>
            <div className="hero-cta" style={{ justifyContent: "center" }}>
              <a href="/services/ai-ugc-video-ads" className="btn btn-ghost">See the service</a>
              <a href="/contact" className="btn btn-primary">Get a quote</a>
            </div>
          </div>
        </section>

        {more.length > 0 && (
          <section className="section alt">
            <div className="container">
              <div className="section-head">
                <h2>Keep reading</h2>
              </div>
              <div className="post-grid">
                {more.map((m) => (
                  <a key={m.slug} href={`/blog/${m.slug}`} className="post-card">
                    {m.image && <img src={m.image} alt={m.imageAlt} loading="lazy" />}
                    <div className="post-card-body">
                      <div className="post-meta">{formatDate(m.date)}</div>
                      <h2>{m.title}</h2>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
