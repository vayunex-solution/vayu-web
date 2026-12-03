'use client';

import React, { useState } from 'react';
import {
  MonitorSmartphone,
  ChefHat,
  LayoutGrid,
  SlidersHorizontal,
  Smartphone,
  Split,
  Printer,
  PackageCheck,
  Check,
  Download,
  Play,
} from 'lucide-react';
import { FOODNEX_DEMOS, FOODNEX_PRODUCT } from '../../data/foodnexData';
import { trackProductInterest } from '../../utils/analytics';
import './FoodNexInteractiveDemo.css';

const MODULE_ICONS = {
  'pos-checkout': MonitorSmartphone,
  'kds-kanban': ChefHat,
  'floorplan-tables': LayoutGrid,
  'addon-modifiers': SlidersHorizontal,
  'server-app': Smartphone,
  'split-payments': Split,
  'thermal-printing': Printer,
  'recipe-inventory': PackageCheck,
};

export default function FoodNexInteractiveDemo() {
  const [activeId, setActiveId] = useState(FOODNEX_DEMOS[0].id);
  const [useGifFallback, setUseGifFallback] = useState(false);

  const activeDemo = FOODNEX_DEMOS.find((d) => d.id === activeId) || FOODNEX_DEMOS[0];

  const handleSelectTab = (demo) => {
    setActiveId(demo.id);
    setUseGifFallback(false);
    trackProductInterest('FoodNex POS', `demo_tab_${demo.id}`);
  };

  return (
    <section id="foodnex-demo" className="fnx-demo" aria-labelledby="fnx-demo-heading">
      <div className="fnx-demo__container">
        {/* Section Header */}
        <div className="fnx-demo__header">
          <span className="fnx-demo__eyebrow">Interactive Product Tour</span>
          <h2 id="fnx-demo-heading" className="fnx-demo__title">
            See Every FoodNex Module in Action
          </h2>
          <p className="fnx-demo__subtitle">
            Switch between all 8 core modules — from 100% offline Counter POS and Kitchen Display
            to 4G/5G QR ordering, thermal KOT printing, and recipe inventory.
          </p>
        </div>

        {/* 8-Module Tab Bar */}
        <div className="fnx-demo__tabs" role="tablist" aria-label="FoodNex POS modules">
          {FOODNEX_DEMOS.map((demo) => {
            const Icon = MODULE_ICONS[demo.id] || Play;
            const isSelected = demo.id === activeDemo.id;
            return (
              <button
                key={demo.id}
                type="button"
                role="tab"
                id={`fnx-tab-${demo.id}`}
                aria-selected={isSelected}
                aria-controls={`fnx-panel-${demo.id}`}
                className={`fnx-demo__tab ${isSelected ? 'is-active' : ''}`}
                onClick={() => handleSelectTab(demo)}
              >
                <Icon size={16} className="fnx-demo__tab-icon" aria-hidden="true" />
                <span>{demo.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Active Demo Showcase Panel */}
        <div
          id={`fnx-panel-${activeDemo.id}`}
          role="tabpanel"
          aria-labelledby={`fnx-tab-${activeDemo.id}`}
          className="fnx-demo__stage"
        >
          {/* Left: Modern Browser / App Frame */}
          <div className="fnx-demo__frame-wrap">
            <div className="fnx-demo__frame">
              <div className="fnx-demo__frame-bar">
                <div className="fnx-window-dots" aria-hidden="true">
                  <span className="fnx-dot fnx-dot--red" />
                  <span className="fnx-dot fnx-dot--yellow" />
                  <span className="fnx-dot fnx-dot--green" />
                </div>
                <span className="fnx-demo__frame-title">
                  FoodNex v{FOODNEX_PRODUCT.version} — {activeDemo.title}
                </span>
                <span className="fnx-demo__live-pill">
                  <span className="fnx-live-dot" aria-hidden="true" />
                  Live Demo
                </span>
              </div>

              <div className="fnx-demo__media">
                {useGifFallback ? (
                  <img
                    key={activeDemo.gif}
                    src={activeDemo.gif}
                    alt={`${activeDemo.title} animated demo`}
                    className="fnx-demo__video"
                  />
                ) : (
                  <video
                    key={activeDemo.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster={activeDemo.poster}
                    className="fnx-demo__video"
                    onError={() => setUseGifFallback(true)}
                  >
                    <source src={activeDemo.video} type="video/mp4" />
                  </video>
                )}
              </div>
            </div>
          </div>

          {/* Right: Feature Details & Bullet Points */}
          <div className="fnx-demo__info">
            <span className="fnx-demo__module-badge">{activeDemo.tabLabel}</span>
            <h3 className="fnx-demo__module-title">{activeDemo.title}</h3>
            <p className="fnx-demo__module-desc">{activeDemo.description}</p>

            <ul className="fnx-demo__bullets">
              {activeDemo.bullets.map((point, idx) => (
                <li key={idx} className="fnx-demo__bullet">
                  <span className="fnx-demo__check" aria-hidden="true">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="fnx-demo__cta-row">
              <a
                href={FOODNEX_PRODUCT.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="fnx-btn-primary"
                onClick={() =>
                  trackProductInterest('FoodNex POS', `demo_cta_${activeDemo.id}`)
                }
              >
                <Download size={17} aria-hidden="true" />
                <span>Start 7-Day Free Trial</span>
              </a>
              <button
                type="button"
                className="fnx-demo__mode-toggle"
                onClick={() => setUseGifFallback((prev) => !prev)}
              >
                {useGifFallback ? 'Switch to HD MP4' : 'Switch to GIF Preview'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
