import type {Metadata, Viewport} from 'next';
import {dictionaries, type Locale, type PolicySlug} from '@/content/dictionary';
import {site} from '@/config/site';
import {alternatesFor, homePath, pathFor} from '@/lib/routes';
import {releaseReady} from '@/lib/readiness';

const OG_LOCALE: Record<Locale, string> = {en: 'en_US', sq: 'sq_AL', it: 'it_IT'};

/** The page opens dark unless the visitor chose light, whatever the system preference. */
export const viewport: Viewport = {themeColor: '#0b100e'};

export function metadataFor(locale: Locale, slug?: PolicySlug): Metadata {
  const dict = dictionaries[locale];
  const title = slug ? `${dict.legalTitles[slug]} — Aureon` : 'Aureon';
  const description = slug ? dict.legalLead[slug] : dict.heroBody;
  const image = {url: '/assets/social-preview.webp', width: 1200, height: 630, alt: dict.heroImage};
  return {
    metadataBase: site.origin ? new URL(site.origin) : undefined,
    title, description,
    applicationName: 'Aureon',
    robots: releaseReady ? {index: true, follow: true} : {index: false, follow: false},
    alternates: site.origin ? {canonical: pathFor(locale, slug), languages: alternatesFor(slug)} : undefined,
    openGraph: {
      title, description, type: 'website', siteName: 'Aureon', locale: OG_LOCALE[locale],
      url: site.origin ? pathFor(locale, slug) : undefined,
      images: site.origin ? [image] : undefined,
    },
    twitter: site.origin ? {card: 'summary_large_image', title, description, images: [image]} : undefined,
    icons: {icon: '/favicon.svg', apple: '/apple-touch-icon.png'},
  };
}

/** Structured data stays factual: name, address and language of the site, no operator or product claims. */
export function websiteJsonLd(locale: Locale): string | null {
  if (!site.origin) return null;
  return JSON.stringify({
    '@context': 'https://schema.org', '@type': 'WebSite', name: 'Aureon', alternateName: 'Aureon Gym Platform',
    url: site.origin + homePath(locale), inLanguage: locale, description: dictionaries[locale].heroBody,
  }).replaceAll('<', '\\u003c');
}
