import guide from '@/data/travel-map.json';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { areas, copy, metadata, path, places } from '@/data/nearby';
import type { Locale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const text = copy[locale];
  if (!text) notFound();
  return metadata(locale, text.index, text.intro);
}

export default async function NearbyPage({ params }: Props) {
  const { locale } = await params;
  const text = copy[locale];
  if (!text) notFound();
  setRequestLocale(locale);
  return (
    <>
      <Header />
      <main>
        <div className="bg-slate-900 px-6 pt-28 pb-12 text-white">
          <div className="max-w-6xl mx-auto">
            <a href={`/${locale}`} className="underline">Cape Cavo Greco</a>
            <h1 className="font-display text-4xl sm:text-5xl mt-4 mb-4">{text.index}</h1>
            <p className="max-w-2xl text-lg">{text.intro}</p>
            <a className="inline-block mt-4 py-3 underline underline-offset-4" href={`/${locale}/travel-map`}>{guide[locale].title}</a>
          </div>
        </div>
        {areas.map(area => (
          <section key={area} className="section-padding">
            <div className="max-w-6xl mx-auto">
              <h2 className="font-display text-3xl mb-6">{text[area]}</h2>
              <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {places.filter(place => place.area === area).map(place => (
                  <li key={place.slug}>
                    <a href={path(locale, place.slug)} className="block h-full overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] hover:shadow-md">
                      <img src={place.image} alt={place.text[locale].name} className="aspect-video w-full object-cover" loading="lazy" />
                      <div className="p-5">
                        <h3 className="font-display text-2xl mb-2">{place.text[locale].name}</h3>
                        <p>{place.text[locale].body}</p>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
