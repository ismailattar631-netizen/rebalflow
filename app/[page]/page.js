import { notFound } from "next/navigation";
import pages from "../content/pages";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import Blocks from "../components/Blocks";
import ContactForm from "../ContactForm";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(pages).map((page) => ({ page }));
}

export async function generateMetadata({ params }) {
  const { page } = await params;
  const p = pages[page];
  if (!p) return {};
  const url = `/${page}`;
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: url },
    openGraph: { title: p.title, description: p.description, url, type: "website", siteName: "Rebalflow" },
    twitter: { card: "summary_large_image", title: p.title, description: p.description },
  };
}

export default async function InfoPage({ params }) {
  const { page } = await params;
  const p = pages[page];
  if (!p) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://rebalflow.com" },
      { "@type": "ListItem", position: 2, name: p.crumb, item: `https://rebalflow.com/${page}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SiteHeader />
      <main>
        <section className="page-hero">
          <div className="container narrow">
            <nav className="crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a> <span>/</span> <span>{p.crumb}</span>
            </nav>
            <span className="pill">{p.eyebrow}</span>
            <h1>{p.h1}</h1>
            <p className="lead">{p.intro}</p>
          </div>
        </section>

        {p.form && (
          <section className="container narrow">
            <div className="cta-box form-box">
              <ContactForm email="rebalflow@gmail.com" />
            </div>
          </section>
        )}

        <article className="container narrow prose">
          <Blocks blocks={p.blocks} />
        </article>

        {p.cta && (
          <section className="section">
            <div className="container">
              <div className="cta-box">
                <h2>Have a product that needs better ads?</h2>
                <p>Send us a link. We’ll reply with ideas and a quote.</p>
                <div className="hero-cta" style={{ justifyContent: "center" }}>
                  <a href="/contact" className="btn btn-primary">Contact us</a>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
