import { NavLink } from 'react-router-dom';
import { brand, navItems } from '../data/siteData';

function Logo() {
  return (
    <div className="logo-wrap">
      <img src={brand.logo} alt="SBR EXIM Consultants logo" className="site-logo" />
      <div>
        <div className="logo-title">
          <span>SBR </span>
          <span className="accent">EXIM</span>
        </div>
        <div className="logo-subtitle">Consultants</div>
      </div>
    </div>
  );
}

export default function Layout({ children }) {
  const waMessage = encodeURIComponent('Hello SBR EXIM Consultants, I would like to know more about your services.');

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container header-inner">
          <NavLink to="/" className="brand-link">
            <Logo />
          </NavLink>

          <nav className="desktop-nav">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <NavLink to="/contact" className="button button-primary header-cta">
            Contact
          </NavLink>
        </div>
      </header>

      <main>{children}</main>

      <a
        href={`https://wa.me/${brand.phoneRaw}?text=${waMessage}`}
        target="_blank"
        rel="noreferrer"
        className="whatsapp-float"
        aria-label="Chat with SBR EXIM Consultants on WhatsApp"
      >
        <span className="whatsapp-pulse" />
        <span className="whatsapp-icon">✆</span>
        <span className="whatsapp-text">
          <span>WhatsApp</span>
          <strong>Chat with us</strong>
        </span>
      </a>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-wide">
            <h3>{brand.name}</h3>
            <p>
              Specialized advisory and compliance support for DGFT, Customs, MEPZ,
              GST, EOU, and export-import documentation requirements.
            </p>
          </div>

          <div>
            <div className="footer-heading">Quick Links</div>
            <div className="footer-links">
              <NavLink to="/about">About Us</NavLink>
              <NavLink to="/services">Services</NavLink>
              <NavLink to="/services/dgft">DGFT Services</NavLink>
              <NavLink to="/services/customs">Customs Services</NavLink>
            </div>
          </div>

          <div>
            <div className="footer-heading">Contact</div>
            <div className="footer-contact">
              <a href={`https://${brand.domain}`} target="_blank" rel="noreferrer">{brand.domain}</a>
              <a href={`mailto:${brand.email}`}>{brand.email}</a>
              <a href={`mailto:${brand.secondaryEmail}`}>{brand.secondaryEmail}</a>
              <a href={`tel:${brand.phoneRaw}`}>{brand.phone}</a>
              <a href={brand.mapsLink} target="_blank" rel="noreferrer">{brand.location}</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
