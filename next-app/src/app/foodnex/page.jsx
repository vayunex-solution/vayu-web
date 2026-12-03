import React from 'react';
import FoodNexPage from '../../pages-source/products/FoodNexPage';

export const metadata = {
  title: 'FoodNex POS | Offline-First Restaurant, Cafe & Hotel POS | Vayunex Solution',
  description:
    'Built by Vayunex Solution for Indian & global cafes, restaurants, cloud kitchens, and hotels. Bill in seconds even without internet, print instant KOT & GST bills, accept Dynamic UPI QR, and run 4G/5G Table & Room QR ordering.',
  alternates: {
    canonical: 'https://www.vayunexsolution.com/foodnex/',
  },
  openGraph: {
    title: 'FoodNex — Smart Offline-First Restaurant & Hotel POS',
    description:
      'Offline-first Restaurant, Cafe & Hotel POS with KDS, 58mm/80mm thermal printing, 4G/5G QR ordering, and Direct WhatsApp Billing.',
    url: 'https://www.vayunexsolution.com/foodnex/',
    images: [
      {
        url: 'https://www.vayunexsolution.com/foodnex/screenshots/hero-pos.jpg',
        width: 1200,
        height: 630,
        alt: 'FoodNex POS Counter Showcase',
      },
    ],
  },
};

export default function Page() {
  return <FoodNexPage />;
}
