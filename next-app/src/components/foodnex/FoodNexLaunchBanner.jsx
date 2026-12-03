'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { trackCTA } from '../../utils/analytics';
import './FoodNexLaunchBanner.css';

export default function FoodNexLaunchBanner() {
  return (
    <section className="fnx-launch-wrap" aria-label="New Product Launch: FoodNex POS">
      <div className="fnx-launch-container">
        <div className="fnx-launch-bar">
          <div className="fnx-launch-left">
            <img
              src="/foodnex/logos/logo.png"
              alt="FoodNex POS Icon"
              className="fnx-launch-icon"
              width={40}
              height={40}
            />
            <span className="fnx-launch-badge">NEW</span>
            <p className="fnx-launch-headline">
              Introducing FoodNex POS — Offline-First Restaurant &amp; Hotel Operating System
            </p>
          </div>

          <Link
            href="/foodnex"
            className="fnx-launch-cta"
            onClick={() => trackCTA('Explore FoodNex', 'Homepage Launch Banner', '/foodnex')}
          >
            <span>Explore FoodNex</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
