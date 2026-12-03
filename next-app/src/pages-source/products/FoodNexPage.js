'use client';

import React, { useMemo } from 'react';
import SEO from '../../components/common/SEO';
import Breadcrumbs from '../../components/common/Breadcrumbs';
import QuickAnswers from '../../components/common/QuickAnswers';
import FAQAccordion from '../../components/common/FAQAccordion';
import FinalCTA from '../../components/common/FinalCTA';
import FoodNexSpotlight from '../../components/foodnex/FoodNexSpotlight';
import FoodNexInteractiveDemo from '../../components/foodnex/FoodNexInteractiveDemo';
import FoodNexPricing from '../../components/foodnex/FoodNexPricing';
import { FOODNEX_PRODUCT, FOODNEX_JOURNEY, FOODNEX_FAQS } from '../../data/foodnexData';
import './FoodNexPage.css';

export default function FoodNexPage() {
  const structuredData = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'FoodNex POS',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Windows 10, Windows 11 (64-bit)',
        softwareVersion: FOODNEX_PRODUCT.version,
        url: 'https://www.vayunexsolution.com/foodnex/',
        downloadUrl: FOODNEX_PRODUCT.downloadUrl,
        description: FOODNEX_PRODUCT.subheadline,
        publisher: {
          '@type': 'Organization',
          name: 'Vayunex Solution',
          url: 'https://www.vayunexsolution.com',
        },
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'INR',
          lowPrice: '0',
          highPrice: '1999',
          offerCount: '4',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FOODNEX_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
    []
  );

  return (
    <main className="fnx-page">
      <SEO
        title="FoodNex POS | Offline-First Restaurant, Cafe & Hotel POS | Vayunex Solution"
        description={FOODNEX_PRODUCT.subheadline}
        keywords="FoodNex POS, offline restaurant POS India, cafe billing software, hotel room QR ordering, KDS kitchen display, 58mm 80mm thermal printing, WhatsApp billing POS"
        canonicalUrl="https://www.vayunexsolution.com/foodnex/"
        structuredData={structuredData}
      />

      {/* 1. Flagship Hero Spotlight */}
      <FoodNexSpotlight isProductPage />

      {/* AEO Breadcrumbs & Direct Answer */}
      <div className="fnx-page__aeo-wrap">
        <Breadcrumbs />
        <QuickAnswers
          title="What is FoodNex POS?"
          answer="FoodNex POS (v3.14.12) by Vayunex Solution is an offline-first desktop POS and cloud ordering platform for restaurants, cafes, cloud kitchens, and hotels. It runs Counter POS, Floor Plan & Table Management, Kitchen Display (KDS), 58mm/80mm ESC/POS thermal printing, and recipe inventory locally on Windows 10/11 without internet, while supporting 4G/5G Table & Room QR ordering, AI Menu Import, and Direct WhatsApp Billing."
        />
      </div>

      {/* 2. Interactive 8-Module Demo */}
      <FoodNexInteractiveDemo />

      {/* 3. How FoodNex Works (3-Step Journey) */}
      <section className="fnx-journey" aria-labelledby="fnx-journey-heading">
        <div className="fnx-journey__container">
          <div className="fnx-journey__header">
            <span className="fnx-demo__eyebrow">3-Step Customer Journey</span>
            <h2 id="fnx-journey-heading" className="fnx-journey__title">
              Go Live in Under 2 Minutes
            </h2>
          </div>

          <div className="fnx-journey__grid">
            {FOODNEX_JOURNEY.map((item) => (
              <article key={item.step} className="fnx-journey__card">
                <span className="fnx-journey__step">{item.step}</span>
                <h3 className="fnx-journey__card-title">{item.title}</h3>
                <p className="fnx-journey__card-desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Plans & Pricing Comparison */}
      <FoodNexPricing />

      {/* 5. FAQ Accordion */}
      <section className="fnx-faq-section" aria-label="FoodNex Frequently Asked Questions">
        <div className="fnx-faq-section__container">
          <FAQAccordion
            faqs={FOODNEX_FAQS}
            title="FoodNex POS — Frequently Asked Questions"
            subtitle="Everything you need to know about offline billing, Windows setup, thermal printers, and the 7-day free trial."
          />
        </div>
      </section>

      <FinalCTA />
    </main>
  );
}
