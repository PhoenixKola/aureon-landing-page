import type {MetadataRoute} from 'next';
import {site} from '@/config/site';
import {releaseReady} from '@/lib/readiness';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  if (!releaseReady) return {rules: {userAgent: '*', disallow: '/'}};
  return {rules: {userAgent: '*', allow: '/'}, sitemap: `${site.origin}/sitemap.xml`};
}
