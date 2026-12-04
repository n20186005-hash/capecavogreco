import type { Metadata } from 'next';
import { routing, type Locale } from '@/i18n/routing';
import records from './nearby-places.json';
import labels from './nearby-labels.json';

export const base = 'https://www.capecavogreco.com';
export const places: Place[] = records;
export const copy = labels;
export const areas = ['cape', 'napa', 'protaras', 'west', 'inland'] as const;
export type Place = {
  slug: string;
  area: string;
  kind: string;
  region: string;
  manager: string;
  localAuthority: boolean;
  query: string;
  mapUrl?: string;
  coordinates: number[];
  trailhead: number[];
  address: string;
  source: string;
  hoursSource?: string;
  feeSource?: string;
  photoSource: string;
  image: string;
  related: string[];
  length: number;
  duration: number;
  phone: string;
  facilities: string[];
  lifeguard: boolean;
  text: Record<Locale, {
    name: string;
    tagline: string;
    body: string;
    context: string;
    walk: string;
    hours: string;
    fee: string;
    transport?: string;
    notice?: string;
    observation?: string;
  }>;
};
export type Label = keyof typeof copy.en;

export function path(locale: Locale, slug?: string) {
  return `/${locale}/nearby${slug ? `/${slug}` : ''}`;
}

export function metadata(locale: Locale, title: string, description: string, place?: Place): Metadata {
  const canonical = base + path(locale, place?.slug);
  const languages = Object.fromEntries(routing.locales.map(lang => [lang, base + path(lang, place?.slug)]));
  languages['x-default'] = base + path('en', place?.slug);
  const images = place ? [base + place.image] : undefined;
  return {
    title, description,
    alternates: { canonical, languages },
    openGraph: { title, description, url: canonical, images },
    twitter: { card: place ? 'summary_large_image' : 'summary', title, description, images },
  };
}

export function maps(place: Place) {
  const query = encodeURIComponent(place.query);
  const entrance = place.trailhead.length === 2 ? place.trailhead : place.mapUrl ? place.coordinates : [];
  const destination = entrance.length === 2 ? encodeURIComponent(entrance.join(',')) : query;
  return {
    place: `https://www.google.com/maps/search/?api=1&query=${query}`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${destination}`,
  };
}

export function access(place: Place, locale: Locale) {
  const text = copy[locale];
  const transport = place.text[locale].transport;
  const westStops = ['vathia-gonia', 'nissi-beach', 'landa-beach', 'makronissos-beach', 'makronissos-tombs', 'ayia-napa-marina', 'waterworld-waterpark', 'musan-underwater-museum'];
  if (westStops.includes(place.slug)) return [transport, text.westBus].filter(Boolean).join(' ');
  if (place.area === 'cape' || place.area === 'protaras') return [transport, text.eastBus].filter(Boolean).join(' ');
  return transport || text.town;
}
