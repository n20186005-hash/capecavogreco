import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { access, base, copy, maps, metadata, path, places, type Label } from '@/data/nearby';
import type { Locale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return places.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const place = places.find(record => record.slug === slug);
  if (!place || !copy[locale]) notFound();
  const { name, body } = place.text[locale];
  return metadata(locale, name, body, place);
}

export default async function GuidePage({ params }: Props) {
  const { locale, slug } = await params;
  const place = places.find(record => record.slug === slug);
  const text = copy[locale];
  if (!place || !text) notFound();
  setRequestLocale(locale);
  const { name, body, context, hours: postedHours, fee: postedFee } = place.text[locale];
  const map = maps(place);
  const related = place.related.map(slug => places.find(record => record.slug === slug)!);
  const route = access(place, locale);
  const beach = place.kind === 'beach';
  const venue = ['museum', 'church', 'heritage'].includes(place.kind);
  const prep = beach ? text.water : place.kind === 'museum' ? text.museumPrep : place.kind === 'church' ? text.churchPrep : text.shoes;
  const time = venue ? text.venueTime : text.early;
  const hours = postedHours || (beach ? text.beachHours : place.kind === 'park' ? text.daylight : '');
  const fee = postedFee || (beach ? text.beachFee : place.kind === 'park' || slug === 'makronissos-tombs' ? text.free : '');
  const transport = 'https://osea.com.cy/en/bus-routes/';
  const url = base + path(locale, slug);
  const more = related.map(p => (
    <li key={p.slug}><a className="underline" href={path(locale, p.slug)}>{p.text[locale].name}</a></li>
  ));
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    '@id': url + '#attraction',
    url, name, description: body, image: base + place.image, hasMap: map.place,
    address: { '@type': 'PostalAddress', addressLocality: place.region, addressCountry: 'CY', ...(place.address ? { streetAddress: place.address } : {}) },
    ...(place.coordinates.length === 2 ? { geo: { '@type': 'GeoCoordinates', latitude: place.coordinates[0], longitude: place.coordinates[1] } } : {}),
  };
  return (
    <>
      <Header />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
        <div className="relative isolate bg-slate-900 px-6 pt-28 pb-16 text-white">
          <img src={place.image} alt={name} className="absolute inset-0 -z-20 h-full w-full object-cover" fetchPriority="high" />
          <div className="absolute inset-0 -z-10 bg-slate-950/70" />
          <div className="max-w-5xl mx-auto">
            <a href={path(locale)} className="underline">{text.index}</a>
            <p className="mt-6">{text[place.area as Label]} · {text[place.kind as Label]}</p>
            <h1 className="font-display text-4xl sm:text-5xl mt-3 mb-5">{name}</h1>
            <div className="flex flex-wrap gap-x-5 gap-y-3">
              <a className="underline" href={map.place}>{text.map}</a>
              <a className="underline" href="#reviews">{text.rating}</a>
              {postedHours && <span>{postedHours}</span>}
            </div>
          </div>
        </div>
        <div className="section-padding">
          <div className="max-w-5xl mx-auto space-y-10">
            <section className="bg-[var(--bg-secondary)] rounded-2xl p-6">
              <h2 className="font-display text-3xl mb-4">{text.about} · {name}</h2>
              <p className="font-semibold mb-3">
                {place.localAuthority ? text.authority : text.management} · {text[place.manager as Label]}
              </p>
              <p>{context}</p>
              <a className="inline-block mt-3 text-sm underline" href={place.source}>{text.source}</a>
            </section>
            <section>
              <h2 className="font-display text-3xl mb-4">{text.facts}</h2>
              <dl className="grid sm:grid-cols-2 gap-4">
                <div><dt className="font-semibold">{text.area}</dt><dd>{place.address || text[place.area as Label]}</dd></div>
                <div><dt className="font-semibold">{text.hours}</dt><dd>{hours || <a className="underline" href={place.source}>{text.source}</a>}</dd></div>
                <div><dt className="font-semibold">{text.fee}</dt><dd>{fee || <a className="underline" href={place.source}>{text.source}</a>}</dd></div>
              </dl>
            </section>
            <section>
              <h2 className="font-display text-3xl mb-4">{text.route}</h2>
              <ol className="list-decimal pl-6 space-y-3">
                <li>{text.town}</li>
                <li>{body}</li>
                <li>{text.next} · <a className="underline" href={path(locale, related[0].slug)}>{related[0].text[locale].name}</a></li>
              </ol>
              <p className="mt-4">{prep}</p>
              <p className="mt-3">{time}</p>
              <a className="inline-block mt-3 underline text-sm" href={place.photoSource}>{text.photo}</a>
            </section>
            <section>
              <h2 className="font-display text-3xl mb-4">{text.transport}</h2>
              <p>{route}</p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4">
                <a className="underline" href={map.directions}>{text.directions}</a>
                <a className="underline" href={transport}>{text.schedule}</a>
                <a className="underline" href={place.source}>{text.source}</a>
              </div>
            </section>
            <section id="reviews" className="scroll-mt-20">
              <h2 className="font-display text-3xl mb-4">{text.rating}</h2>
              <a className="underline" href={map.place}>{text.map}</a>
            </section>
            <section>
              <h2 className="font-display text-3xl mb-4">{text.faq}</h2>
              {[[text.q1, context], [text.q2, prep], [text.q3, more], [text.q4, postedHours || time], [text.q5, route]].map(([q, a]) => (
                <details key={String(q)} className="border-b border-[var(--border-color)] py-4">
                  <summary className="font-semibold cursor-pointer">{q}</summary>
                  {typeof a === 'string' ? <p className="mt-3">{a}</p> : <ul className="mt-3 space-y-2">{a}</ul>}
                </details>
              ))}
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
