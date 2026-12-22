import {dictionaries, type LegalSection, type Locale, type PolicySlug} from '../content/dictionary.ts';
import {site} from '../config/site.ts';

const facts = {
  name: site.operator.name,
  address: site.operator.address,
  jurisdiction: site.operator.jurisdiction,
  registration: [site.operator.registrationNumber, site.operator.taxId].filter(Boolean).join(' · ') || null,
  privacyEmail: site.operator.privacyEmail,
  contact: site.contactEmail ?? site.operator.privacyEmail,
} as const;
export type LegalFacts = Record<keyof typeof facts, string | null>;

/**
 * Legal copy carries `{{fact|PLACEHOLDER}}` tokens and `{{!drafting note}}` sentences. A supplied fact replaces its token;
 * a missing one renders as `[PLACEHOLDER]`, which keeps the release gate closed. Notes show only while a fact is missing.
 */
export function resolveLegalText(text: string, values: LegalFacts = facts): string {
  let missing = false;
  const filled = text.replace(/\{\{(\w+)\|([^}]+)\}\}/g, (_, key: string, placeholder: string) => {
    const value = values[key as keyof LegalFacts];
    if (!value) missing = true;
    return value || `[${placeholder}]`;
  });
  return filled.replace(/\s*\{\{!([^}]+)\}\}/g, (_, note: string) => (missing ? ` ${note}` : '')).trim();
}

export function legalSections(locale: Locale, slug: PolicySlug): LegalSection[] {
  return dictionaries[locale][`${slug}Sections`].map(([heading, text]) => [heading, resolveLegalText(text)]);
}
