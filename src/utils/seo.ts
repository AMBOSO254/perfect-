import { OpportunitySectionId, ViewType } from '../types/wellness';

export const SITE_URL = 'https://perfecthealthsolutions.co.ke';
export const SITE_NAME = 'Perfect Health Solutions';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/aistudio/image_97cc44af.png`;

export const VIEW_PATHS: Record<ViewType, string> = {
  home: '/',
  products: '/products',
  meditation: '/meditation',
  nutrition: '/nutrition',
  business: '/business',
  opportunity: '/opportunity',
  recipes: '/recipes',
  about: '/about',
  sitemap: '/sitemap',
  'story-admin': '/admin',
};

const PATH_TO_VIEW: Record<string, ViewType> = {
  '/': 'home',
  '/index.html': 'home',
  '/products': 'products',
  '/meditation': 'meditation',
  '/nutrition': 'nutrition',
  '/business': 'business',
  '/opportunity': 'opportunity',
  '/recipes': 'recipes',
  '/about': 'about',
  '/sitemap': 'sitemap',
  '/admin': 'story-admin',
  '/story-admin': 'story-admin',
};

const HASH_TO_VIEW: Record<string, ViewType> = {
  '#': 'home',
  '#home': 'home',
  '#/': 'home',
  '#products': 'products',
  '#meditation': 'meditation',
  '#nutrition': 'nutrition',
  '#business': 'business',
  '#opportunity': 'opportunity',
  '#recipes': 'recipes',
  '#about': 'about',
  '#sitemap': 'sitemap',
  '#/admin': 'story-admin',
  '#admin': 'story-admin',
  '#story-admin': 'story-admin',
};

const OPPORTUNITY_SECTION_IDS = new Set<OpportunitySectionId>([
  'explore',
  'become-ibo',
  'how-it-works',
  'leadership',
  'stories',
  'join',
]);

export interface PageSeoConfig {
  title: string;
  description: string;
  canonicalPath?: string;
  robots: 'index, follow' | 'noindex, nofollow';
  ogType: 'website';
  ogImage: string;
  ogImageAlt: string;
}

export const PAGE_SEO: Record<ViewType, PageSeoConfig> = {
  home: {
    title: 'Perfect Health Solutions | Natural Wellness in Kenya',
    description:
      'Explore organic supplements, nutrition guidance, meditation routines, and natural wellness programs across Kenya and Africa with Perfect Health Solutions.',
    canonicalPath: '/',
    robots: 'index, follow',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'Fresh whole foods, berries, grains, and pure water representing natural wellness',
  },
  products: {
    title: 'Organic Supplements Store | Perfect Health Solutions',
    description:
      'Browse 15 botanical wellness supplements for metabolism, vitality, organ care, joints, and family health. Order across Kenya and Africa via WhatsApp.',
    canonicalPath: '/products',
    robots: 'index, follow',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'Perfect Health Solutions organic botanical supplements catalogue',
  },
  meditation: {
    title: 'Guided Meditation Lab | Perfect Health Solutions',
    description:
      'Build calm, steady daily focus with guided breathwork, stress-reset audio routines, and lifestyle coaching designed for everyday wellness in Kenya.',
    canonicalPath: '/meditation',
    robots: 'index, follow',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'Guided meditation and stress-reset wellness program',
  },
  nutrition: {
    title: 'Personalized Meal Plans | Perfect Health Solutions',
    description:
      'Discover practical whole-food meal plans, balanced daily nutrition habits, and natural guidance tailored for busy households in Kenya and Africa.',
    canonicalPath: '/nutrition',
    robots: 'index, follow',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'Balanced whole-food nutrition meal plans',
  },
  business: {
    title: '21-Day Organ Detox Cycle | Perfect Health Solutions',
    description:
      'Follow the structured 21-day natural detox routine combining hydration, whole foods, and botanical wellness habits across Kenya and Africa.',
    canonicalPath: '/business',
    robots: 'index, follow',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'Structured 21-day organ detox wellness cycle',
  },
  opportunity: {
    title: 'IBO Business Opportunity | Perfect Health Solutions',
    description:
      'Learn how the OQATA Independent Business Owner (IBO) wellness opportunity works with structured mentorship, product education, and transparent expectations.',
    canonicalPath: '/opportunity',
    robots: 'index, follow',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'OQATA Wellness Solutions Independent Business Owner opportunity',
  },
  recipes: {
    title: 'Healthy Tips & Recipes Hub | Perfect Health Solutions',
    description:
      'Explore everyday wellness tips, herbal drinks, whole-food recipes, and simple kitchen habits that support balanced living across Kenya and Africa.',
    canonicalPath: '/recipes',
    robots: 'index, follow',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'Healthy whole-food recipes and natural wellness drinks',
  },
  about: {
    title: 'About Us | Perfect Health Solutions',
    description:
      'Learn about Perfect Health Solutions, our education-first natural wellness philosophy, quality certifications, and seven active African markets.',
    canonicalPath: '/about',
    robots: 'index, follow',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'About Perfect Health Solutions natural wellness platform',
  },
  sitemap: {
    title: 'Site Map | Perfect Health Solutions',
    description:
      'Navigate every public page, supplement category, wellness program, and IBO business opportunity section on the Perfect Health Solutions website.',
    canonicalPath: '/sitemap',
    robots: 'index, follow',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'Perfect Health Solutions site navigation map',
  },
  'story-admin': {
    title: 'Admin Dashboard | Perfect Health Solutions',
    description:
      'Private administrative dashboard for managing Perfect Health Solutions success story entries.',
    robots: 'noindex, nofollow',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'Perfect Health Solutions',
  },
};

export function normalizePathname(pathname: string): string {
  const cleaned = pathname.trim().replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned.toLowerCase();
}

export function getCanonicalUrl(path: string): string {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

export function parseOpportunityHash(hash: string): OpportunitySectionId | undefined {
  const raw = hash.replace(/^#/, '').replace(/^opp-/, '').toLowerCase();
  if (OPPORTUNITY_SECTION_IDS.has(raw as OpportunitySectionId)) {
    return raw as OpportunitySectionId;
  }
  return undefined;
}

export function resolveRouteFromLocation(
  pathname: string,
  hash: string
): { view: ViewType; opportunitySection?: OpportunitySectionId } {
  const normalizedHash = hash.trim().toLowerCase();

  // Keep private #/admin and legacy hash links working even when loaded from /
  if (normalizedHash === '#/admin' || normalizedHash === '#admin' || normalizedHash === '#story-admin') {
    return { view: 'story-admin' };
  }

  const normalizedPath = normalizePathname(pathname);
  const pathView = PATH_TO_VIEW[normalizedPath];

  if (pathView === 'opportunity') {
    return {
      view: 'opportunity',
      opportunitySection: parseOpportunityHash(normalizedHash) ?? 'explore',
    };
  }

  if (pathView && pathView !== 'home') {
    return { view: pathView };
  }

  // Fallback for legacy hash URLs on root path (e.g. /#products, /#opportunity)
  if (normalizedHash && HASH_TO_VIEW[normalizedHash]) {
    return { view: HASH_TO_VIEW[normalizedHash] };
  }

  // Handle legacy opportunity section hash on root path (e.g. /#opp-stories)
  if (normalizedHash.startsWith('#opp-')) {
    return {
      view: 'opportunity',
      opportunitySection: parseOpportunityHash(normalizedHash) ?? 'explore',
    };
  }

  return { view: 'home' };
}

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  Object.entries(attributes).forEach(([key, value]) => {
    el!.setAttribute(key, value);
  });
}

function upsertCanonical(href?: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!href) {
    if (link) link.remove();
    return;
  }
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function applyPageSeo(view: ViewType) {
  if (typeof document === 'undefined') return;
  const seo = PAGE_SEO[view] ?? PAGE_SEO.home;
  const canonicalUrl = seo.canonicalPath ? getCanonicalUrl(seo.canonicalPath) : undefined;

  document.title = seo.title;

  upsertMeta('meta[name="description"]', {
    name: 'description',
    content: seo.description,
  });

  upsertMeta('meta[name="robots"]', {
    name: 'robots',
    content: seo.robots,
  });

  upsertCanonical(canonicalUrl);

  upsertMeta('meta[property="og:type"]', {
    property: 'og:type',
    content: seo.ogType,
  });

  upsertMeta('meta[property="og:site_name"]', {
    property: 'og:site_name',
    content: SITE_NAME,
  });

  upsertMeta('meta[property="og:title"]', {
    property: 'og:title',
    content: seo.title,
  });

  upsertMeta('meta[property="og:description"]', {
    property: 'og:description',
    content: seo.description,
  });

  if (canonicalUrl) {
    upsertMeta('meta[property="og:url"]', {
      property: 'og:url',
      content: canonicalUrl,
    });
  } else {
    document.head.querySelector('meta[property="og:url"]')?.remove();
  }

  upsertMeta('meta[property="og:image"]', {
    property: 'og:image',
    content: seo.ogImage,
  });

  upsertMeta('meta[property="og:image:alt"]', {
    property: 'og:image:alt',
    content: seo.ogImageAlt,
  });

  upsertMeta('meta[name="twitter:card"]', {
    name: 'twitter:card',
    content: 'summary_large_image',
  });

  upsertMeta('meta[name="twitter:title"]', {
    name: 'twitter:title',
    content: seo.title,
  });

  upsertMeta('meta[name="twitter:description"]', {
    name: 'twitter:description',
    content: seo.description,
  });

  upsertMeta('meta[name="twitter:image"]', {
    name: 'twitter:image',
    content: seo.ogImage,
  });

  upsertMeta('meta[name="twitter:image:alt"]', {
    name: 'twitter:image:alt',
    content: seo.ogImageAlt,
  });
}
