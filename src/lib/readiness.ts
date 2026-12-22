import {locales, policySlugs} from '../content/dictionary.ts';
import {site} from '../config/site.ts';
import {legalSections} from './legal.ts';

const required: Record<string, unknown> = {
  'SITE_ORIGIN (verified HTTPS origin)': site.origin,
  'APP_ENTRY_URL (verified HTTPS address)': site.appEntryUrl,
  OWNER_LEGAL_NAME: site.operator.name,
  OWNER_LEGAL_ADDRESS: site.operator.address,
  OWNER_JURISDICTION: site.operator.jurisdiction,
  PRIVACY_CONTACT_EMAIL: site.operator.privacyEmail,
  'LEGAL_APPROVED=true (real legal approval)': site.legal.approved,
  LEGAL_APPROVER: site.legal.approver,
  LEGAL_APPROVAL_DATE: site.legal.approvedAt,
};
const openPlaceholders = locales.flatMap(locale => policySlugs.flatMap(slug =>
  legalSections(locale, slug).filter(([, text]) => /\[[^\]]+\]/.test(text)).map(([heading]) => `${locale}/${slug} "${heading}"`)));

/** The single release gate: pages, robots.txt, sitemap.xml and `npm run release:check` all read this list. */
export const releaseBlockers: string[] = [
  ...Object.entries(required).filter(([, value]) => !value).map(([key]) => key),
  ...openPlaceholders.map(where => `Legal placeholder still open: ${where}`),
];
export const releaseReady = releaseBlockers.length === 0;
