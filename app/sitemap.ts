import type {MetadataRoute} from 'next';
import {site} from '@/config/site';
import {releaseReady} from '@/lib/readiness';
import {alternatesFor, locales, pathFor, policySlugs} from '@/lib/routes';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!releaseReady) return [];
  return [undefined, ...policySlugs].flatMap(slug => locales.map(locale => ({
    url: site.origin + pathFor(locale, slug),
    alternates: {languages: Object.fromEntries(Object.entries(alternatesFor(slug)).map(([lang, path]) => [lang, site.origin + path]))},
  })));
}
