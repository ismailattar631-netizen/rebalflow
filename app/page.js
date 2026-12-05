const CONTACT_EMAIL = "rebalflow@gmail.com";

const services = [
  {
    icon: "🎬",
    title: "AI UGC Video Ads",
    text: "Authentic creator-style video ads with realistic AI presenters — testimonials, unboxings, reviews and problem/solution hooks.",
  },
  {
    icon: "📦",
    title: "Product Showcase Videos",
    text: "Cinematic product shots and lifestyle scenes for e-commerce, launches and marketplace listings — no studio needed.",
  },
  {
    icon: "⚡",
    title: "Hook & Ad Variations",
    text: "Dozens of hooks, angles and edits from one brief so you can test fast and scale the winners on Meta, TikTok and YouTube.",
  },
  {
    icon: "🧠",
    title: "Prompt Packs",
    text: "Ready-to-use prompt packs for AI video and image tools, tuned for ads, products and social content.",
  },
  {
    icon: "🖼️",
    title: "Social Creatives",
    text: "Thumbnails, static ads, carousels and short-form edits that match your brand and stop the scroll.",
  },
  {
    icon: "🛠️",
    title: "AI Workflow Setup",
    text: "We set up AI content workflows for your team so you can keep producing on-brand creatives in-house.",
  },
];

const steps = [
  { n: "01", title: "Share your brief", text: "Tell us about your product, audience, platform and goal. A link and a few lines are enough to start." },
  { n: "02", title: "We script & create", text: "Our team writes hooks and scripts, then produces your AI UGC videos and creatives." },
  { n: "03", title: "Review & revise", text: "You get drafts to review. We refine until every ad feels on-brand and ready to run." },
  { n: "04", title: "Launch & scale", text: "Receive final files in every format you need — 9:16, 1:1, 16:9 — and order more variations of the winners." },
];

const packages = [
  {
    name: "Starter",
    tag: "Test the waters",
    features: ["3 AI UGC video ads", "Up to 30 seconds each", "2 hook variations per ad", "9:16 vertical format", "1 revision round"],
  },
  {
    name: "Growth",
    tag: "Most popular",
    featured: true,
    features: ["10 AI UGC video ads", "Up to 60 seconds each", "5 hook variations per ad", "All formats (9:16, 1:1, 16:9)", "Scripts included", "2 revision rounds"],
  },
  {
    name: "Custom",
    tag: "Brands & agencies",
    features: ["Monthly creative volume", "Dedicated AI presenters", "Product videos + statics", "Prompt packs for your team", "Priority turnaround"],
  },
];

const faqs = [
  {
    q: "What is an AI UGC ad?",
    a: "It is a short video ad in the style of user-generated content — a person talking to camera, reviewing or demonstrating a product — produced with AI tools instead of a physical shoot.",
  },
  {
    q: "How fast is delivery?",
    a: "Most orders are delivered within a few days of an approved brief. Larger and custom orders get a timeline before we start.",
  },
  {
    q: "Which platforms are the ads made for?",
    a: "Instagram Reels, Facebook, TikTok, YouTube Shorts and any paid social placement. We export in the aspect ratios each platform needs.",
  },
  {
    q: "Can you match my brand?",
    a: "Yes. Share your colours, tone, product photos and any guidelines and we will keep every creative consistent with your brand.",
  },
  {
    q: "Do I own the final videos?",
    a: "Yes — once delivered and paid for, you can use the final creatives in your ads and on your channels.",
  },
];

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Rebalflow",
    url: "https://rebalflow.com",
    description: "AI UGC ads agency creating video ads, product videos and creative assets for brands.",
    email: CONTACT_EMAIL,
    areaServed: "Worldwide",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="nav">
        <div className="container nav-inner">
          <a href="#top" className="logo" aria-label="Rebalflow home">
            <span className="logo-mark">R</span>
            <span>Rebalflow</span>
          </a>
          <nav className="nav-links" aria-label="Main">
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#packages">Packages</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a href="#contact" className="btn btn-primary btn-sm">Get a quote</a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <span className="pill">AI UGC Ads Agency</span>
              <h1>
                Scroll-stopping <span className="grad">UGC ads</span>, made with AI.
              </h1>
              <p className="lead">
                Rebalflow creates creator-style video ads, product videos and social creatives for brands — faster than
                a shoot, cheaper than hiring creators, and built to convert.
              </p>
              <div className="hero-cta">
                <a href="#contact" className="btn btn-primary">Start your project</a>
                <a href="#services" className="btn btn-ghost">See what we make</a>
              </div>
              <ul className="hero-points">
                <li>✓ Delivery in days, not weeks</li>
                <li>✓ Unlimited hook testing</li>
                <li>✓ Every format included</li>
              </ul>
            </div>

            <div className="phones" aria-hidden="true">
              <div className="phone phone-back">
                <div className="phone-screen s2">
                  <span className="chip">Product demo</span>
                  <div className="caption">“Watch what happens in 3 seconds…”</div>
                </div>
              </div>
              <div className="phone phone-front">
                <div className="phone-screen s1">
                  <span className="chip">● REC</span>
                  <div className="avatar" />
                  <div className="caption">“I didn’t believe it either — until I tried it.”</div>
                  <div className="cta-bar">Shop now →</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="platforms">
          <div className="container">
            <p>Built for the feeds that sell</p>
            <div className="platform-row">
              <span>Instagram Reels</span>
              <span>TikTok</span>
              <span>YouTube Shorts</span>
              <span>Facebook Ads</span>
              <span>Amazon &amp; Shopify</span>
            </div>
          </div>
        </section>

        <section id="services" className="section">
          <div className="container">
            <div className="section-head">
              <span className="pill">Services</span>
              <h2>Everything your ads need, in one place</h2>
              <p>From the first hook to the final export — we handle the creative so you can focus on scaling.</p>
            </div>
            <div className="cards">
              {services.map((s) => (
                <article key={s.title} className="card">
                  <div className="card-icon">{s.icon}</div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section alt">
          <div className="container compare">
            <div>
              <span className="pill">Why AI UGC</span>
              <h2>Traditional UGC is slow. Yours doesn’t have to be.</h2>
              <p>
                Finding creators, shipping products and waiting weeks for one video kills momentum. AI UGC lets you test
                more angles, faster, at a fraction of the cost.
              </p>
            </div>
            <div className="compare-table">
              <div className="row head"><span /> <span>Traditional</span> <span className="hl">Rebalflow</span></div>
              <div className="row"><span>Turnaround</span><span>2–4 weeks</span><span className="hl">Days</span></div>
              <div className="row"><span>Variations</span><span>1–2 per creator</span><span className="hl">As many as you need</span></div>
              <div className="row"><span>Shipping products</span><span>Required</span><span className="hl">Not needed</span></div>
              <div className="row"><span>Re-edits &amp; new hooks</span><span>Extra fees</span><span className="hl">Built in</span></div>
            </div>
          </div>
        </section>

        <section id="process" className="section">
          <div className="container">
            <div className="section-head">
              <span className="pill">Process</span>
              <h2>From brief to live ads in 4 steps</h2>
            </div>
            <div className="steps">
              {steps.map((s) => (
                <div key={s.n} className="step">
                  <span className="step-n">{s.n}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="packages" className="section alt">
          <div className="container">
            <div className="section-head">
              <span className="pill">Packages</span>
              <h2>Pick a starting point</h2>
              <p>Every brand is different — tell us your goals and we’ll send a quote tailored to you.</p>
            </div>
            <div className="pricing">
              {packages.map((p) => (
                <div key={p.name} className={`plan${p.featured ? " featured" : ""}`}>
                  <span className="plan-tag">{p.tag}</span>
                  <h3>{p.name}</h3>
                  <ul>
                    {p.features.map((f) => (
                      <li key={f}>✓ {f}</li>
                    ))}
                  </ul>
                  <a href="#contact" className={`btn ${p.featured ? "btn-primary" : "btn-ghost"} btn-block`}>
                    Get a quote
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="section">
          <div className="container narrow">
            <div className="section-head">
              <span className="pill">FAQ</span>
              <h2>Questions, answered</h2>
            </div>
            <div className="faq">
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container">
            <div className="cta-box">
              <h2>Ready for ads that actually get watched?</h2>
              <p>Send us your product link and goal. We’ll reply with ideas and a quote.</p>
              <form className="contact-form" action={`mailto:${CONTACT_EMAIL}`} method="post" encType="text/plain">
                <input name="name" placeholder="Your name" required aria-label="Your name" />
                <input name="email" type="email" placeholder="Work email" required aria-label="Work email" />
                <input name="brand" placeholder="Brand / product link" aria-label="Brand or product link" />
                <textarea name="message" rows={4} placeholder="What do you need? (e.g. 5 UGC ads for TikTok)" aria-label="Message" />
                <button type="submit" className="btn btn-primary btn-block">Send request</button>
              </form>
              <p className="small">
                Or email us directly at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a href="#top" className="logo">
            <span className="logo-mark">R</span>
            <span>Rebalflow</span>
          </a>
          <p>© {new Date().getFullYear()} Rebalflow. AI UGC ads for brands.</p>
        </div>
      </footer>
    </>
  );
}
