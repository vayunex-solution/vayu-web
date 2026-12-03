'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  WifiOff,
  Sparkles,
  Printer,
  QrCode,
  MessageCircle,
  Download,
  ArrowRight,
  ExternalLink,
  Monitor,
  CheckCircle2,
} from 'lucide-react';
import { FOODNEX_PRODUCT } from '../../data/foodnexData';
import { trackCTA } from '../../utils/analytics';
import './FoodNexSpotlight.css';

const BADGE_ICONS = {
  'wifi-off': WifiOff,
  sparkles: Sparkles,
  printer: Printer,
  'qr-code': QrCode,
  'message-circle': MessageCircle,
};

export default function FoodNexSpotlight({ isProductPage = false }) {
  const [activePreview, setActivePreview] = useState('overview');

  const handleScrollToDemo = (e) => {
    const demoEl = document.getElementById('foodnex-demo');
    if (demoEl) {
      e.preventDefault();
      demoEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      className={`fnx-spotlight ${isProductPage ? 'fnx-spotlight--hero' : ''}`}
      aria-labelledby="fnx-spotlight-heading"
    >
      <div className="fnx-spotlight__bg" aria-hidden="true">
        <div className="fnx-spotlight__orb fnx-spotlight__orb--1" />
        <div className="fnx-spotlight__orb fnx-spotlight__orb--2" />
        <div className="fnx-spotlight__grid" />
      </div>

      <div className="fnx-spotlight__container">
        <div className="fnx-spotlight__card">
          {/* Left Content Column */}
          <div className="fnx-spotlight__content">
            {/* Brand Header & Eyebrow */}
            <div className="fnx-spotlight__brand-row">
              <div className="fnx-spotlight__logo-wrap">
                <img
                  src={FOODNEX_PRODUCT.logos.brand}
                  alt="FoodNex POS Logo"
                  className="fnx-spotlight__brand-logo"
                  width={160}
                  height={42}
                />
              </div>
              <span className="fnx-spotlight__flagship-pill">
                <span className="fnx-live-dot" aria-hidden="true" />
                Flagship SaaS Product by Vayunex
              </span>
            </div>

            {/* Version & Platform Meta */}
            <div className="fnx-spotlight__meta">
              <Monitor size={14} aria-hidden="true" />
              <span>
                v{FOODNEX_PRODUCT.version} • {FOODNEX_PRODUCT.platform}
              </span>
            </div>

            {/* Headline */}
            {isProductPage ? (
              <h1 id="fnx-spotlight-heading" className="fnx-spotlight__title">
                Smart Offline-First{' '}
                <span className="fnx-gradient-text">Restaurant, Cafe &amp; Hotel POS</span>
              </h1>
            ) : (
              <h2 id="fnx-spotlight-heading" className="fnx-spotlight__title">
                Smart Offline-First{' '}
                <span className="fnx-gradient-text">Restaurant, Cafe &amp; Hotel POS</span>
              </h2>
            )}

            {/* Subheadline */}
            <p className="fnx-spotlight__subtitle">{FOODNEX_PRODUCT.subheadline}</p>

            {/* Key Trust Badges */}
            <ul className="fnx-spotlight__badges" aria-label="FoodNex key capabilities">
              {FOODNEX_PRODUCT.trustBadges.map((badge) => {
                const IconComp = BADGE_ICONS[badge.icon] || CheckCircle2;
                return (
                  <li key={badge.id} className="fnx-spotlight__badge">
                    <IconComp size={15} className="fnx-spotlight__badge-icon" aria-hidden="true" />
                    <span>{badge.label}</span>
                  </li>
                );
              })}
            </ul>

            {/* Primary & Secondary CTAs */}
            <div className="fnx-spotlight__actions">
              <a
                href={FOODNEX_PRODUCT.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="fnx-btn-primary"
                onClick={() =>
                  trackCTA('Start 7-Day Free Trial', 'FoodNex Spotlight', FOODNEX_PRODUCT.downloadUrl)
                }
              >
                <Download size={18} aria-hidden="true" />
                <span>Start 7-Day Free Trial</span>
              </a>

              {isProductPage ? (
                <a
                  href="#foodnex-demo"
                  className="fnx-btn-secondary"
                  onClick={handleScrollToDemo}
                >
                  <span>Explore Interactive Demo</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href="/foodnex"
                  className="fnx-btn-secondary"
                  onClick={() => trackCTA('Explore FoodNex', 'FoodNex Spotlight', '/foodnex')}
                >
                  <span>Explore FoodNex</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              )}

              <a
                href={FOODNEX_PRODUCT.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="fnx-link-external"
                onClick={() =>
                  trackCTA('Visit FoodNex Site', 'FoodNex Spotlight', FOODNEX_PRODUCT.websiteUrl)
                }
              >
                <span>foodnex.vayunexsolution.com</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Visual Showcase Column */}
          <div className="fnx-spotlight__visual">
            <div className="fnx-preview-frame">
              {/* App Window Header */}
              <div className="fnx-preview-frame__bar">
                <div className="fnx-window-dots" aria-hidden="true">
                  <span className="fnx-dot fnx-dot--red" />
                  <span className="fnx-dot fnx-dot--yellow" />
                  <span className="fnx-dot fnx-dot--green" />
                </div>

                <div className="fnx-preview-switcher" role="tablist" aria-label="Preview view">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activePreview === 'overview'}
                    className={`fnx-preview-tab ${activePreview === 'overview' ? 'is-active' : ''}`}
                    onClick={() => setActivePreview('overview')}
                  >
                    POS Screen
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activePreview === 'counter'}
                    className={`fnx-preview-tab ${activePreview === 'counter' ? 'is-active' : ''}`}
                    onClick={() => setActivePreview('counter')}
                  >
                    In-Store Setup
                  </button>
                </div>
              </div>

              {/* Screenshot Display */}
              <div className="fnx-preview-frame__body">
                <img
                  src={
                    activePreview === 'overview'
                      ? FOODNEX_PRODUCT.heroImages.posOverview
                      : FOODNEX_PRODUCT.heroImages.counterHero
                  }
                  alt={
                    activePreview === 'overview'
                      ? 'FoodNex Counter POS active dine-in billing screen'
                      : 'FoodNex POS running at modern cafe and restaurant counter'
                  }
                  className="fnx-preview-frame__img"
                />
              </div>

              {/* Floating Proof Strip */}
              <div className="fnx-preview-frame__footer">
                <span className="fnx-preview-status">
                  <span className="fnx-live-dot" aria-hidden="true" />
                  Offline SQLite Engine Ready
                </span>
                <span className="fnx-preview-tag">No Credit Card Required</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
