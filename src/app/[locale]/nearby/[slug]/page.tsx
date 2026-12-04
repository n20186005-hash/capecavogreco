import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { access, base, copy, maps, metadata, path, places, type Label, type Place } from '@/data/nearby';
import type { Locale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: Locale; slug: string }> };

const lodging = {
  cape: 'stayCape',
  napa: 'stayNapa',
  protaras: 'stayProtaras',
  west: 'stayWest',
  inland: 'stayInland',
} as const;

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

function Section({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} className="scroll-mt-20">
      <h2 className="font-display text-3xl mb-4">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

export default async function GuidePage({ params }: Props) {
  const { locale, slug } = await params;
  const place = places.find(record => record.slug === slug);
  const text = copy[locale];
  if (!place || !text) notFound();
  setRequestLocale(locale);
  const { name, body, context, tagline, walk, notice, observation, hours: postedHours, fee: postedFee } = place.text[locale];
  const map = maps(place);
  const related = place.related.flatMap(slug => places.filter(record => record.slug === slug));
  const kind = text[place.kind as Label];
  const area = text[place.area as Label];
  const areaAddress = place.address || place.region;
  const manager = text[place.manager as Label] || place.manager;
  const management = place.localAuthority ? text.authority : text.management;
  const managementSentence = (place.localAuthority ? text.authoritySentence : text.managementSentence).replace('{manager}', () => manager);
  const route = access(place, locale);
  const beach = place.kind === 'beach';
  const chapel = place.kind === 'church';
  const museum = place.kind === 'museum';
  const outdoor = ['trail', 'natural', 'harbour'].includes(place.kind);
  const prep = notice || (beach ? text.water : museum ? text.museumPrep : chapel ? text.churchPrep : text.shoes);
  const time = museum || chapel || place.kind === 'heritage' ? text.venueTime : text.early;
  const hours = postedHours || (beach ? text.beachHours : place.kind === 'park' ? text.daylight
    : chapel ? text.chapelHours : place.kind === 'trail' ? text.trailHours : text.outdoorHours);
  const sourceLink = <a className="underline" href={place.source}>{text.source}</a>;
  const hoursLink = place.hoursSource && <a className="underline" href={place.hoursSource}>{text.scheduleVenue}</a>;
  const feeLink = place.feeSource && <a className="underline" href={place.feeSource}>{text.ticketVenue}</a>;
  const fee = postedFee || (beach ? text.beachFee : place.kind === 'park' || slug === 'makronissos-tombs' ? text.free
    : outdoor || chapel || slug === 'ayia-napa-aqueduct' ? text.outsideFee : sourceLink);
  const facilities = place.facilities.map(label => text[label as Label]);
  const coords = place.coordinates.length ? place.coordinates : place.trailhead;
  const coordsLabel = place.coordinates.length ? text.coordinates : text.trailhead;
  const km = place.length >= 1000;
  const length = new Intl.NumberFormat(locale, { style: 'unit', unit: km ? 'kilometer' : 'meter' })
    .format(km ? place.length / 1000 : place.length);
  const photoBreak = body.search(/[.!?](?=\s+[A-ZΑ-ΩŁŚŻŹĆĘÓŃÜÖÇŞĞİ])|。/u);
  const lead = photoBreak >= 0 ? body.slice(0, photoBreak + 1) : body;
  const camera = photoBreak >= 0 ? body.slice(photoBreak + 1).trim() : walk;
  const walkSteps = observation ? walk.split(/(?<=[.!?])\s+(?=\p{Lu})|(?<=。)(?=.)/u) : [walk, camera];
  const linkTo = (p: Place) => <a className="underline" href={path(locale, p.slug)}>{p.text[locale].name}</a>;
  const directionsLink = <a className="underline" href={map.directions}>{text.directions}</a>;
  const reviewLink = <a className="underline" href={place.mapUrl || map.place}>{text.reviewsLink}</a>;
  const more = <ul className="space-y-2">{related.map(p => <li key={p.slug}>{linkTo(p)}</li>)}</ul>;
  const facts: [string, ReactNode][] = [
    [text.siteName, <span key="map-name" lang="en">{place.query}</span>],
    [text.category, kind],
    [text.area, area],
    [text.address, <span key="address" lang="en">{areaAddress}</span>],
    [management, manager],
    [text.hours, hours],
    [text.fee, fee],
  ];
  if (coords.length) facts.push([coordsLabel, coords.join(', ')]);
  if (place.length) facts.push([text.length, length]);
  if (place.duration) facts.push([text.duration, `${place.duration} ${text.minutes}`]);
  if (facilities.length) facts.push([text.amenities, facilities.join(' · ')]);
  if (place.phone) facts.push([text.contact, <a key="phone" className="underline" href={`tel:${place.phone.replaceAll(' ', '')}`}>{place.phone}</a>]);
  const questions: [string, ReactNode][] = [
    [text.q1, walk], [text.q2, prep], [text.q3, more], [text.q4, hours],
    [text.q5, <><p>{route}</p>{directionsLink}</>], [text.q6, camera], [text.q7, <>{fee} {feeLink}</>],
    [text.q10, <><span lang="en">{areaAddress}</span> · {directionsLink}</>],
  ];
  if (place.lifeguard) questions.push([text.q11, text.patrol]);
  if (chapel) questions.push([text.q12, text.chapelHours]);
  if (facilities.length) questions.push([text.q8, facilities.join(' · ')]);
  if (observation) questions.push([text.q9, observation]);
  const url = base + path(locale, slug);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    '@id': url + '#attraction',
    url, name, description: body, image: base + place.image, hasMap: map.place,
    address: { '@type': 'PostalAddress', addressLocality: place.region, addressCountry: 'CY', ...(place.address && place.address !== place.region ? { streetAddress: place.address } : {}) },
    ...(place.coordinates.length === 2 ? { geo: { '@type': 'GeoCoordinates', latitude: place.coordinates[0], longitude: place.coordinates[1] } } : {}),
  };
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Cape Cavo Greco', item: `${base}/${locale}` },
      { '@type': 'ListItem', position: 2, name: text.index, item: base + path(locale) },
      { '@type': 'ListItem', position: 3, name, item: url },
    ],
  };
  return (
    <>
      <Header />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, '\\u003c') }} />
        <div className="relative isolate bg-slate-900 px-6 pt-28 pb-16 text-white">
          <img src={place.image} alt={name} className="absolute inset-0 -z-20 h-full w-full object-cover" fetchPriority="high" />
          <div className="absolute inset-0 -z-10 bg-slate-950/70" />
          <div className="max-w-5xl mx-auto">
            <a href={path(locale)} className="underline">{text.index}</a>
            <p className="mt-6">{area} · {kind}</p>
            <h1 className="font-display text-4xl sm:text-5xl mt-3 mb-3">{name}</h1>
            <p className="text-xl mb-5">{tagline}</p>
            <div className="flex flex-wrap gap-x-5 gap-y-3">
              <a className="underline" href={map.place}>{text.map}</a>
              <a className="underline" href="#reviews">{text.rating}</a>
              <span>{hours}</span>
            </div>
          </div>
        </div>
        <div className="section-padding">
          <div className="max-w-5xl mx-auto space-y-10">
            <div className="bg-[var(--bg-secondary)] rounded-2xl p-6">
              <Section title={text.aboutPlace.replace('{name}', name)}>
                <p className="font-semibold">{managementSentence}</p>
                <p>{context}</p>
                <p>{sourceLink}</p>
              </Section>
            </div>
            <Section title={`${text.explore} · ${name}`}><p>{lead}</p></Section>
            <Section title={text.tips}><p>{time}</p></Section>
            <Section title={text.features}>
              <p>{tagline}</p>
              {place.length > 0 && <p>{text.length} · {length}{place.duration > 0 && ` · ${place.duration} ${text.minutes}`}</p>}
              {facilities.length > 0 && <p>{facilities.join(' · ')}</p>}
            </Section>
            <Section title={text.facts}>
              <dl className="grid sm:grid-cols-2 gap-4 rounded-2xl bg-[var(--bg-secondary)] p-5">
                {facts.map(([term, value]) => <div key={term}><dt className="font-semibold">{term}</dt><dd>{value}</dd></div>)}
              </dl>
            </Section>
            <Section title={text.hours}>
              <p>{hours}</p>
              {hoursLink && <p>{hoursLink}</p>}
              {place.lifeguard && <p>{text.patrol}</p>}
            </Section>
            <Section title={text.fee}><p>{fee}</p>{feeLink && <p>{feeLink}</p>}</Section>
            <Section title={text.transport}>
              <p>{route}</p>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                <a className="underline" href={map.directions}>{text.directions}</a>
                <a className="underline" href="https://osea.com.cy/en/bus-routes/">{text.schedule}</a>
              </div>
            </Section>
            <Section title={text.discover}><p>{observation || context}</p></Section>
            <Section title={text.walk}>
              <ol className="list-decimal pl-6 space-y-3">
                {walkSteps.map((step, index) => <li key={index}>{step}</li>)}
                <li>{text.next} · {related[0] && linkTo(related[0])}</li>
              </ol>
            </Section>
            <Section title={text.notice}><p>{prep}</p></Section>
            <Section title={text.camera}>
              <p>{camera}</p>
              <figure>
                <img src={place.image} alt={name} className="w-full max-h-[36rem] object-cover rounded-2xl" loading="lazy" />
                <figcaption className="mt-2 text-sm"><a className="underline" href={place.photoSource}>{text.photo}</a></figcaption>
              </figure>
            </Section>
            <Section title={text.stay}><p>{text[lodging[place.area as keyof typeof lodging]]}</p></Section>
            <Section title={text.rating} id="reviews">
              <p>{text.reviewTopics.replace('{name}', () => name)}</p>
              <p>{reviewLink}</p>
            </Section>
            <Section title={text.arrival}>
              <p lang="en">{areaAddress} · {place.query}</p>
              {coords.length > 0 && <p>{coordsLabel} · {coords.join(', ')}</p>}
              <p className="flex flex-wrap gap-x-5 gap-y-2">
                <a className="underline" href={map.place}>{text.map}</a>
                {place.mapUrl && <a className="underline" href={place.mapUrl}>{text.exactMap}</a>}
                <a className="underline" href={map.directions}>{text.directions}</a>
              </p>
            </Section>
            <Section title={text.faq}>
              {questions.map(([q, a]) => (
                <details key={q} className="border-b border-[var(--border-color)] py-3">
                  <summary className="font-semibold cursor-pointer">{q}</summary>
                  <div className="mt-3">{a}</div>
                </details>
              ))}
            </Section>
            <Section title={text.index}>{more}</Section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
