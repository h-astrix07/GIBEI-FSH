export type ContentStatus = 'DRAFT' | 'APPROVED' | 'HIDDEN';

export interface GlobalContent {
  siteName: string;
  shortName: string;
  institutionName: string;
  tagline: string;
  prototypeNotice: string;
  seoTitle: string;
  seoDescription: string;
  footerDescription: string;
  copyrightText: string;
  navCtaLabel: string;
  status: ContentStatus;
}

export interface HeroContent {
  badgeText: string;
  headline: string;
  subheadline: string;
  primaryCtaLabel: string;
  primaryCtaTarget: string;
  secondaryCtaLabel: string;
  secondaryCtaTarget: string;
  recruitCtaLabel: string;
  partnerCtaLabel: string;
  visualCaption: string;
  status: ContentStatus;
}

export interface AboutItem {
  key: string;
  category: 'overview' | 'literacy' | 'vision' | 'mission' | 'value';
  title: string;
  content: string;
  order: number;
  status: ContentStatus;
  notes?: string;
}

export interface HighlightItem {
  id: string;
  label: string;
  value: string;
  unitNote: string;
  description: string;
  order: number;
  status: ContentStatus;
  notes?: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  shortSummary: string;
  description: string;
  iconName: string;
  audienceTag: string;
  ctaLabel: string;
  detailPoints: string[];
  order: number;
  status: ContentStatus;
  notes?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  description: string;
  assetKey: string;
  imagePath: string;
  imageAlt: string;
  isPlaceholder: boolean;
  dateLabel: string;
  order: number;
  status: ContentStatus;
  notes?: string;
}

export interface LeadershipItem {
  id: string;
  roleType: 'DIRECTOR' | 'DIVISION';
  title: string;
  leaderName: string;
  divisionCode: string;
  description: string;
  assetKey: string;
  imagePath: string;
  imageAlt: string;
  isPlaceholder: boolean;
  order: number;
  status: ContentStatus;
  notes?: string;
}

export interface PartnerItem {
  id: string;
  name: string;
  shortName: string;
  groupType: 'ECOSYSTEM' | 'SECURITIES_OR_PARTNER';
  roleDescription: string;
  assetKey: string;
  imagePath: string;
  imageAlt: string;
  isPlaceholder: boolean;
  verificationNote: string;
  websiteUrl: string;
  order: number;
  status: ContentStatus;
  notes?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  status: ContentStatus;
  notes?: string;
}

export interface ContactChannel {
  key: string;
  label: string;
  value: string;
  url: string;
  status: ContentStatus;
  notes?: string;
}

export interface AssetItem {
  assetKey: string;
  category: string;
  label: string;
  filePath: string;
  altText: string;
  isPlaceholder: boolean;
  status: ContentStatus;
  notes?: string;
}

export interface SiteContent {
  meta: {
    generatedAt: string;
    source: 'excel' | 'fallback';
    warnings: string[];
  };
  global: GlobalContent;
  hero: HeroContent;
  about: AboutItem[];
  highlights: HighlightItem[];
  programs: ProgramItem[];
  gallery: GalleryItem[];
  leadership: {
    director: LeadershipItem | null;
    divisions: LeadershipItem[];
  };
  partners: {
    ecosystem: PartnerItem[];
    securitiesOrPartners: PartnerItem[];
  };
  faq: FaqItem[];
  contact: Record<string, ContactChannel>;
  assets: Record<string, AssetItem>;
}
