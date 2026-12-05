export default function SiteHeader() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="/" className="logo" aria-label="Rebalflow home">
          <span className="logo-mark">R</span>
          <span>Rebalflow</span>
        </a>
        <nav className="nav-links" aria-label="Main">
          <div className="nav-drop">
            <a href="/#services">Services</a>
            <div className="nav-menu">
              <a href="/services/ai-ugc-video-ads">AI UGC Video Ads</a>
              <a href="/services/product-video-ads">Product Video Ads</a>
              <a href="/services/prompt-packs">Prompt Packs</a>
            </div>
          </div>
          <a href="/#process">Process</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </nav>
        <a href="/contact" className="btn btn-primary btn-sm">Get a quote</a>
      </div>
    </header>
  );
}
