import React from 'react';
import { footer } from '../content/homepage';

const QUICK_LINK_TARGETS = {
  Home: '#top',
  'About Us': '#founder',
  Programmes: '#programmes',
  Community: '#community',
  'Success Stories': '#stories',
  Resources: null,
  'Contact Us': '#contact-details',
};

export default function SiteFooter() {
  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <p className="footer__wordmark">BEMORE</p>
            <p className="footer__name">{footer.brand}</p>
            <p className="footer__description">{footer.description}</p>
          </div>

          <div className="footer__contact" id="contact-details">
            <p className="footer__label">{footer.contactLabel}</p>
            <p className="footer__placeholder">{footer.contactPlaceholder}</p>
          </div>

          <div className="footer__social">
            <p className="footer__label">{footer.socialLabel}</p>
            <p className="footer__placeholder">{footer.socialPlaceholder}</p>
          </div>
        </div>

        <div className="footer__quick">
          <div>
            <p className="footer__label">{footer.quickLinksLabel}</p>
            <nav className="footer__links" aria-label="Quick links">
              <ul>
                {footer.quickLinks.map((label) => {
                  const target = QUICK_LINK_TARGETS[label];
                  if (target === null) {
                    return (
                      <li key={label}>
                        <span
                          className="placeholder-link"
                          title="Placeholder link — no destination supplied"
                        >
                          {label}
                          <span className="sr-only"> (placeholder link)</span>
                        </span>
                      </li>
                    );
                  }
                  return (
                    <li key={label}>
                      <a href={target}>{label}</a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="footer__legal">
            <div className="footer__legal-links">
              {footer.legalLinks.map((label) => (
                <span
                  key={label}
                  className="placeholder-link"
                  title="Placeholder link — no destination supplied"
                >
                  {label}
                  <span className="sr-only"> (placeholder link)</span>
                </span>
              ))}
            </div>
            <p className="footer__copyright">{footer.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
