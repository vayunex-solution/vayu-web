'use client';

import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ThemeToggle from '../../common/ThemeToggle';
import './Navbar.css';

import vayunexLogo from '../../../assets/images/vayunex-logo.webp';

const NAV_LINKS = [
  { label: 'FoodNex POS', to: '/foodnex', badge: 'Flagship' },
  { label: 'Products', to: '/products', hasDropdown: true },
  { label: 'Services', to: '/#outcomes' },
  { label: 'Blog', to: '/blog' },
  { label: 'Company', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const PRODUCT_DROPDOWN_ITEMS = [
  {
    name: 'FoodNex POS',
    desc: 'Offline-First Restaurant, Cafe & Hotel POS',
    to: '/foodnex',
    logo: '/foodnex/logos/logo.png',
    badge: 'Flagship',
  },
  {
    name: 'PayNex',
    desc: 'Smart GST Invoicing & UPI Billing',
    to: '/products/paynex',
    logo: '/images/paynex-logo.webp',
  },
  {
    name: 'SocialNex',
    desc: 'AI Social Media Command Center',
    to: '/products/socialnex',
    logo: '/images/socialnex-logo.webp',
  },
  {
    name: 'SchoolDost',
    desc: 'Verified Campus & Student Network',
    to: '/products/schooldost',
    logo: '/images/schooldost-logo.webp',
  },
  {
    name: 'Jwelnex ERP',
    desc: 'Jewellery Showroom & RFID ERP',
    to: '/products/jwelnex',
  },
  {
    name: 'InventoryNex',
    desc: 'Multi-Warehouse Inventory Telemetry',
    to: '/products/inventorynex',
  },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location?.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'auto';
    return () => { document.body.style.overflow = 'auto'; };
  }, [isMobileMenuOpen]);

  const handleServicesClick = (e) => {
    if (location.pathname === '/') {
      e.preventDefault();
      const section = document.getElementById('outcomes');
      if (section) section.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${isMobileMenuOpen ? 'navbar--open' : ''}`} role="navigation" aria-label="Main navigation">
        <div className="navbar__container">

          {/* Logo */}
          <Link to="/" className="navbar__logo" aria-label="Vayunex Solution Home">
            <img
              src={vayunexLogo?.src || vayunexLogo || '/images/vayunex-logo.webp'}
              alt="Vayunex"
              className="navbar__logo-img"
              width={36}
              height={36}
              style={{ width: '36px', height: '36px', objectFit: 'contain' }}
            />
            <div className="navbar__logo-text">
              <span className="navbar__logo-main">VAYUNEX</span>
              <span className="navbar__logo-sub">SOLUTION</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <ul className="navbar__links">
            {NAV_LINKS.map(({ label, to, badge, hasDropdown }) => (
              <li key={label} className={hasDropdown ? 'navbar__item--dropdown' : ''}>
                {label === 'Services' ? (
                  <Link
                    to={to}
                    className="navbar__link"
                    onClick={handleServicesClick}
                  >
                    {label}
                  </Link>
                ) : hasDropdown ? (
                  <>
                    <Link
                      to={to}
                      className={`navbar__link navbar__link--has-dropdown ${location.pathname.startsWith('/products') ? 'navbar__link--active' : ''}`}
                    >
                      <span>{label}</span>
                      <svg className="navbar__chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </Link>
                    <div className="navbar__dropdown" role="menu" aria-label="Products submenu">
                      <div className="navbar__dropdown-grid">
                        {PRODUCT_DROPDOWN_ITEMS.map((item) => (
                          <Link
                            key={item.name}
                            to={item.to}
                            role="menuitem"
                            className={`navbar__dropdown-item ${item.badge ? 'navbar__dropdown-item--featured' : ''}`}
                          >
                            <div className="navbar__dropdown-icon">
                              {item.logo ? (
                                <img src={item.logo} alt="" width={24} height={24} />
                              ) : (
                                <span>{item.name[0]}</span>
                              )}
                            </div>
                            <div className="navbar__dropdown-text">
                              <div className="navbar__dropdown-title">
                                <span>{item.name}</span>
                                {item.badge && <span className="navbar__flagship-tag">{item.badge}</span>}
                              </div>
                              <span className="navbar__dropdown-desc">{item.desc}</span>
                            </div>
                          </Link>
                        ))}
                      </div>
                      <div className="navbar__dropdown-footer">
                        <Link to="/products" className="navbar__dropdown-all">
                          View All Products &rarr;
                        </Link>
                        <a
                          href="https://foodnex.vayunexsolution.com/download/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="navbar__dropdown-trial"
                        >
                          Try FoodNex Free (7 Days)
                        </a>
                      </div>
                    </div>
                  </>
                ) : (
                  <Link
                    to={to}
                    className={`navbar__link ${badge ? 'navbar__link--flagship' : ''} ${location.pathname === to ? 'navbar__link--active' : ''}`}
                  >
                    <span>{label}</span>
                    {badge && <span className="navbar__flagship-tag">{badge}</span>}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* Right Actions */}
          <div className="navbar__actions">
            <ThemeToggle />
            <Link to="/contact" className="navbar__cta" id="navbar-cta">
              Talk to Engineering
            </Link>

            {/* Hamburger */}
            <button
              className={`navbar__hamburger ${isMobileMenuOpen ? 'navbar__hamburger--open' : ''}`}
              onClick={() => setMobileMenuOpen(prev => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle navigation menu"
              id="hamburger-btn"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`navbar__drawer ${isMobileMenuOpen ? 'navbar__drawer--open' : ''}`} aria-hidden={!isMobileMenuOpen}>
        <div className="navbar__drawer-inner">
          <ul className="navbar__mobile-links">
            {NAV_LINKS.map(({ label, to, badge }, i) => (
              <li key={label} style={{ '--delay': `${i * 0.06}s` }}>
                {label === 'Services' ? (
                  <Link
                    to={to}
                    className="navbar__mobile-link"
                    onClick={handleServicesClick}
                  >
                    {label}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </Link>
                ) : (
                  <Link
                    to={to}
                    className="navbar__mobile-link"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                      {label}
                      {badge && <span className="navbar__flagship-tag">{badge}</span>}
                    </span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="navbar__drawer-footer">
            <Link
              to="/contact"
              className="navbar__mobile-cta"
              onClick={() => setMobileMenuOpen(false)}
              id="navbar-mobile-cta"
            >
              Talk to Engineering
            </Link>
            <div className="navbar__drawer-theme">
              <span>Theme</span>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>

      {/* Backdrop */}
      {isMobileMenuOpen && (
        <div className="navbar__backdrop" onClick={() => setMobileMenuOpen(false)} aria-hidden="true" />
      )}
    </>
  );
};

export default Navbar;
