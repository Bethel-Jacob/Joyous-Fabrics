import { Link } from "react-router-dom";
import { site } from "../data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <strong className="logo">{site.brand}</strong>
          <p className="muted">{site.tagline}</p>
          <p className="muted">{site.address}</p>
          <p>
            <a href="tel:+2348037002118">+234 803 700 2118</a>
          </p>
          <p>
            <a href="tel:+2349118973575">+234 911 897 3575</a>
          </p>
        </div>
        <div>
          <span className="eyebrow">Explore</span> {site.footerNav.map((n) => (
            <Link key={n.label} to={n.to} className="block">
              {n.label}
            </Link>
          ))}
        </div>

        <div>
          <span className="eyebrow">Follow Us</span>
          <p className="muted">Joyous Fabrics and More</p>
          <p>Facebook TikTok Instagram</p>
          <a href="tel:08037002118" className="link">Call us today</a>
        </div>
      </div>
      <div className="container footer-base small">
        <span>
         © {new Date().getFullYear()}{site.brand}. Step in with joy, step out in style! 
        </span>
        <span>Website powered by SME Pad</span>
      </div>
    </footer>
  );
}