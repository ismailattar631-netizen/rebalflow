export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="/" className="logo">
            <span className="logo-mark">R</span>
            <span>Rebalflow</span>
          </a>
          <p>
            AI-made UGC ads, product videos and prompt packs for brands that need more creative, faster.
          </p>
          <a href="mailto:rebalflow@gmail.com" className="footer-mail">rebalflow@gmail.com</a>
        </div>
        <div>
          <h4>Services</h4>
          <a href="/services/ai-ugc-video-ads">AI UGC Video Ads</a>
          <a href="/services/product-video-ads">Product Video Ads</a>
          <a href="/services/prompt-packs">Prompt Packs</a>
        </div>
        <div>
          <h4>Company</h4>
          <a href="/about">About</a>
          <a href="/blog">Blog</a>
          <a href="/contact">Contact</a>
          <a href="/#faq">FAQ</a>
        </div>
        <div>
          <h4>Legal</h4>
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/terms">Terms of Service</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {year} Rebalflow. All rights reserved.</p>
      </div>
    </footer>
  );
}
