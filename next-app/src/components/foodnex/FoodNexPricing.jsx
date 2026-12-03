'use client';

import React from 'react';
import { Check, Monitor, Download, Sparkles } from 'lucide-react';
import { FOODNEX_PLANS, FOODNEX_PRODUCT } from '../../data/foodnexData';
import { trackCTA } from '../../utils/analytics';
import './FoodNexPricing.css';

export default function FoodNexPricing() {
  return (
    <section id="foodnex-pricing" className="fnx-pricing" aria-labelledby="fnx-pricing-heading">
      <div className="fnx-pricing__container">
        <div className="fnx-pricing__header">
          <span className="fnx-demo__eyebrow">Transparent Plans &amp; Pricing</span>
          <h2 id="fnx-pricing-heading" className="fnx-pricing__title">
            Start Free for 7 Days. Scale Without Limits.
          </h2>
          <p className="fnx-pricing__subtitle">
            Every plan includes our offline-first Windows POS engine, ESC/POS thermal printing, and
            GST billing. No credit card required to start your trial.
          </p>
        </div>

        <div className="fnx-pricing__grid">
          {FOODNEX_PLANS.map((plan) => (
            <article
              key={plan.code}
              className={`fnx-plan-card ${plan.popular ? 'fnx-plan-card--popular' : ''}`}
            >
              <div className="fnx-plan-card__top">
                <span
                  className={`fnx-plan-card__badge ${
                    plan.popular ? 'fnx-plan-card__badge--popular' : ''
                  }`}
                >
                  {plan.popular && <Sparkles size={13} aria-hidden="true" />}
                  {plan.badge}
                </span>

                <h3 className="fnx-plan-card__name">{plan.name}</h3>

                <div className="fnx-plan-card__price-row">
                  <span className="fnx-plan-card__price">{plan.priceLabel}</span>
                  <span className="fnx-plan-card__period">{plan.periodLabel}</span>
                </div>

                <div className="fnx-plan-card__terminals">
                  <Monitor size={14} aria-hidden="true" />
                  <span>
                    {plan.maxTerminals} {plan.maxTerminals === 1 ? 'Terminal' : 'Terminals'}
                  </span>
                </div>
              </div>

              <ul className="fnx-plan-card__features">
                {plan.features.map((feat, idx) => (
                  <li key={idx} className="fnx-plan-card__feature">
                    <Check size={15} className="fnx-plan-card__check" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <a
                href={FOODNEX_PRODUCT.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`fnx-plan-card__cta ${
                  plan.popular ? 'fnx-plan-card__cta--popular' : ''
                }`}
                onClick={() =>
                  trackCTA(`FoodNex Plan: ${plan.name}`, 'FoodNex Pricing', FOODNEX_PRODUCT.downloadUrl)
                }
              >
                <Download size={16} aria-hidden="true" />
                <span>{plan.ctaLabel}</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
