import generatedContent from '../generated/content.json';
import { fallbackContent } from './fallbackContent';
import type { SiteContent } from '../types/content';

export function getSiteContent(): SiteContent {
  const raw = generatedContent as Partial<SiteContent> | undefined;
  if (!raw || typeof raw !== 'object') {
    return fallbackContent;
  }

  return {
    meta: raw.meta ?? fallbackContent.meta,
    global: { ...fallbackContent.global, ...(raw.global ?? {}) },
    hero: { ...fallbackContent.hero, ...(raw.hero ?? {}) },
    about: Array.isArray(raw.about) && raw.about.length > 0 ? raw.about : fallbackContent.about,
    highlights:
      Array.isArray(raw.highlights) && raw.highlights.length > 0
        ? raw.highlights
        : fallbackContent.highlights,
    programs: Array.isArray(raw.programs) ? raw.programs : fallbackContent.programs,
    gallery: Array.isArray(raw.gallery) ? raw.gallery : fallbackContent.gallery,
    leadership: {
      director: raw.leadership?.director ?? fallbackContent.leadership.director,
      divisions: Array.isArray(raw.leadership?.divisions)
        ? raw.leadership.divisions
        : fallbackContent.leadership.divisions,
    },
    partners: {
      ecosystem: Array.isArray(raw.partners?.ecosystem)
        ? raw.partners.ecosystem
        : fallbackContent.partners.ecosystem,
      securitiesOrPartners: Array.isArray(raw.partners?.securitiesOrPartners)
        ? raw.partners.securitiesOrPartners
        : fallbackContent.partners.securitiesOrPartners,
    },
    faq: Array.isArray(raw.faq) ? raw.faq : fallbackContent.faq,
    contact: raw.contact && Object.keys(raw.contact).length > 0 ? raw.contact : fallbackContent.contact,
    assets: raw.assets ?? fallbackContent.assets,
  };
}
