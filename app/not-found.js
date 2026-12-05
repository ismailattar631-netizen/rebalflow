import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";

export const metadata = {
  title: "Page not found — Rebalflow",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
    <SiteHeader />
    <main className="section" style={{ minHeight: "80vh", display: "grid", placeItems: "center", textAlign: "center" }}>
      <div className="container narrow">
        <span className="pill">404</span>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", margin: "18px 0 12px", letterSpacing: "-0.03em" }}>
          This page has moved on
        </h1>
        <p style={{ color: "var(--muted)", fontSize: "1.1rem", marginBottom: 28 }}>
          Rebalflow is now an AI UGC ads agency for brands. The page you were looking for is no longer available.
        </p>
        <a href="/" className="btn btn-primary">Go to homepage</a>
      </div>
    </main>
    <SiteFooter />
    </>
  );
}
