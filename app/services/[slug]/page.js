import { notFound } from "next/navigation";
import services from "../../content/services";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import Blocks from "../../components/Blocks";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  const url = `/services/${s.slug}`;
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: url },
    openGraph: { title: s.title, description: s.description, url, type: "website", siteName: "Rebalflow" },
    twitter: { card: "summary_large_image", title: s.title, description: s.description },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();

  const url = `https://rebalflow.com/services/${s.slug}`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.name,
      description: s.description,
      url,
      provider: { "@type": "Organization", name: "Rebalflow", url: "https://rebalflow.com" },
      areaServed: "Worldwide",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://rebalflow.com" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://rebalflow.com/#services" },
        { "@type": "ListItem", position: 3, name: s.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: s.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  const others = services.filter((x) => x.slug !== s.slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SiteHeader />
      <main>
        <section className="page-hero">
          <div className="container narrow">
            <nav className="crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a> <span>/</span> <a href="/#services">Services</a> <span>/</span> <span>{s.name}</span>
            </nav>
            <span className="pill">{s.eyebrow}</span>
            <h1>{s.h1}</h1>
            <p className="lead">{s.intro}</p>
            <div className="hero-cta">
              <a href="/contact" className="btn btn-primary">Get a quote</a>
              <a href="#faq" className="btn btn-ghost">Read the FAQ</a>
            </div>
          </div>
        </section>

        <article className="container narrow prose">
          <Blocks blocks={s.blocks} />

          <h2 id="faq">Frequently asked questions</h2>
          <div className="faq">
            {s.faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </article>

        <section className="section">
          <div className="container">
            <div className="cta-box">
              <h2>Want to see what this looks like for your product?</h2>
              <p>Send a product link and a line about your goal. We’ll reply with ideas and a quote.</p>
              <div className="hero-cta" style={{ justifyContent: "center" }}>
                <a href="/contact" className="btn btn-primary">Start your project</a>
              </div>
            </div>
          </div>
        </section>

        <section className="section alt">
          <div className="container">
            <div className="section-head">
              <h2>Other services</h2>
            </div>
            <div className="cards two">
              {others.map((o) => (
                <a key={o.slug} href={`/services/${o.slug}`} className="card">
                  <h3>{o.name}</h3>
                  <p>{o.description}</p>
                  <span className="card-link">Learn more →</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
