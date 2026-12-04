import { useTranslations, useMessages, useLocale } from 'next-intl';

import labels from '@/data/nearby-labels.json';
import { path, places } from '@/data/nearby';

const featured = [
  'nisia-beach',
  'ayia-napa-marina',
  'cyherbia-botanical-park',
  'musan-underwater-museum',
  'famagusta-cultural-centre',
  'old-agios-georgios-church-paralimni',
].flatMap(slug => places.filter(place => place.slug === slug));

export default function NearbySection() {
  const locale = useLocale() as keyof typeof labels;
  const t = useTranslations('nearby');
  const messages = useMessages() as any;
  const items = (messages?.nearby?.items || []) as Array<{ name: string; distance: string; description: string }>;
  const hasIntro = messages?.nearby?.intro;

  return (
    <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-6xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-6 text-center"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        <div className="w-12 h-0.5 mb-8 mx-auto" style={{ background: 'var(--accent)' }} />

        {hasIntro && (
          <div className="max-w-3xl mx-auto mb-12 text-center">
            <p
              className="text-base leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {t('intro')}
            </p>
          </div>
        )}

        <p className="text-center mb-8"><a className="font-semibold underline underline-offset-4" href={`/${locale}/nearby`}>{labels[locale].index}</a></p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <div 
              key={index}
              className="flex flex-col p-6 rounded-2xl bg-white/5 border border-white/10 shadow-sm hover:shadow-md transition-shadow"
            >
              <h3
                className="font-display text-2xl font-semibold mb-2"
                style={{ color: 'var(--text-primary)' }}
              >
                {item.name}
              </h3>
              <div 
                className="inline-block px-3 py-1 text-sm rounded-full mb-4 self-start"
                style={{ background: 'var(--accent)', color: 'white' }}
              >
                {item.distance}
              </div>
              <p
                className="text-base leading-relaxed flex-grow"
                style={{ color: 'var(--text-secondary)' }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map(place => (
            <li key={place.slug}>
              <a className="block rounded-xl border border-[var(--border-color)] px-4 py-3 font-semibold underline underline-offset-4" href={path(locale, place.slug)}>
                {place.text[locale].name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
