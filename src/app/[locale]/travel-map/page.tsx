import {notFound} from 'next/navigation';
import {setRequestLocale} from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {base, places, path, copy} from '@/data/nearby';
import {routing, type Locale} from '@/i18n/routing';
import guide from '@/data/travel-map.json';

type Props = {params: Promise<{locale: Locale}>};
const url = (lang: Locale) => base + '/' + lang + '/travel-map';
const routes = [
  {"id":1,"color":"#8d3451","hours":"3–4","back":"15–20",
    "stops":[
      {"slug":"ayia-napa-monastery","n":1,"x":226,"y":207,"walk":true,"travel":"0–5","stay":25},
      {"slug":"thalassa-museum","n":2,"x":259,"y":231,"walk":true,"travel":"5–10","stay":60},
      {"slug":"ayia-napa-harbour","n":3,"x":242,"y":269,"walk":true,"travel":"15–20","stay":35}
    ]},
  {"id":2,"color":"#20644c","hours":"3–4","back":"15–25",
    "stops":[
      {"slug":"sculpture-park","n":4,"x":302,"y":243,"walk":false,"travel":"10–15","stay":35},
      {"slug":"cactus-park","n":5,"x":341,"y":255,"walk":true,"travel":"5–10","stay":30},
      {"slug":"cape-greco-environmental-centre","n":6,"x":401,"y":312,"walk":false,"travel":"15–25","stay":60}
    ]},
  {"id":3,"color":"#155998","hours":"4–5","back":"15–25",
    "stops":[
      {"slug":"nissi-beach","n":7,"x":173,"y":224,"walk":false,"travel":"10–20","stay":35},
      {"slug":"landa-beach","n":8,"x":119,"y":235,"walk":true,"travel":"20–30","stay":35},
      {"slug":"makronissos-beach","n":9,"x":69,"y":251,"walk":true,"travel":"15–25","stay":45}
    ]},
  {"id":4,"color":"#773ca0","hours":"4–5","back":"25–40",
    "stops":[
      {"slug":"protaras-ocean-aquarium","n":10,"x":303,"y":119,"walk":false,"travel":"25–40","stay":80},
      {"slug":"agia-triada-beach","n":11,"x":347,"y":109,"walk":false,"travel":"5–10","stay":30},
      {"slug":"louma-beach","n":12,"x":382,"y":143,"walk":false,"travel":"10–15","stay":35}
    ]},
  {"id":5,"color":"#93420e","hours":"8–9","back":"20–35",
    "stops":[
      {"slug":"cyherbia-botanical-park","n":13,"x":44,"y":108,"walk":false,"travel":"30–45","stay":100},
      {"slug":"hadjigiorkis-flourmill-museum","n":14,"x":137,"y":74,"walk":false,"travel":"15–25","stay":60},
      {"slug":"deryneia-folk-museum","n":15,"x":220,"y":40,"walk":false,"travel":"10–20","stay":60}
    ]}
];
function labels(locale: Locale) {
  const t = guide[locale];
  return [[t.r1,t.a1],[t.r2,t.a2],[t.r3,t.a3],[t.r4,t.a4],[t.r5,t.a5]];
}
export async function generateMetadata({params}: Props) {
  const {locale} = await params;
  if (!routing.locales.includes(locale)) notFound();
  const {title, intro: description} = guide[locale];
  const languages = Object.fromEntries(routing.locales.map(l => [l,url(l)]));
  languages['x-default'] = url('en');
  return {title, description, alternates:{canonical:url(locale), languages},
    openGraph:{title,description,url:url(locale)}};
}

export default async function TravelMap({params}: Props) {
  const {locale} = await params;
  if (!routing.locales.includes(locale)) notFound();
  setRequestLocale(locale);
  const t = guide[locale];
  const names = labels(locale);
  return <>
    <Header/>
    <main className="break-words">
      <div className="bg-slate-900 text-white pt-28 pb-10 px-5">
        <div className="max-w-4xl mx-auto">
          <a className="underline" href={path(locale)}>{copy[locale].index}</a>
          <h1 className="font-display text-4xl sm:text-5xl my-5">{t.title}</h1>
          <p className="text-lg max-w-2xl">{t.intro}</p>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-7 leading-relaxed">
        <figure className="grid sm:grid-cols-2 gap-5 items-center">
          <svg viewBox="0 0 460 364" className="w-full rounded-2xl" role="img" aria-label={t.map}>
            <rect width="460" height="364" fill="#bce4e8"/>
            <path fill="#fff5db" stroke="#63999c" strokeWidth="3" d="M-4 -4H335Q318 53 367 82T409 147Q445 180 429 226T440 320Q448 359 396 337L331 291Q295 271 261 286T191 249Q171 240 145 258L86 274Q55 305 -4 273Z"/>
            <path stroke="#426575" strokeWidth="3" fill="none" d="M422 65V24l-9 19 9-4 9 4-9-19M32 312q10 8 20 0t20 0t20 0m-46 16q10 8 20 0t20 0"/>
            <g fontSize="15" fill="#234052" textAnchor="middle" fontWeight="600">
              <text x="422" y="18">N</text>
              <text x="224" y="177">Ayia Napa</text>
              <text x="373" y="194">Protaras</text>
              <text x="317" y="337">Cape Greco</text>
            </g>
            {routes.map(r => <g key={r.id}>
              <polyline points={r.stops.map(s=>s.x+','+s.y).join(' ')} stroke={r.color} strokeDasharray="6 3" strokeWidth="4" fill="none"/>
              {r.stops.map(s=><g key={s.n}>
                <circle cx={s.x} cy={s.y} r="16" fill={r.color}/>
                <text x={s.x} y={s.y+6} textAnchor="middle" fill="white" fontSize="17" fontWeight="700">{s.n}</text>
              </g>)}
            </g>)}
          </svg>
          <figcaption>{t.map}
            <nav className="mt-3 space-y-2">
              {routes.map((r,i)=><a key={r.id} className="block underline py-2 pl-3" style={{borderLeft:'6px solid '+r.color}} href={'#tour-'+r.id}>{r.stops[0].n}–{r.stops[2].n} · {names[i][0]}</a>)}
            </nav>
          </figcaption>
        </figure>
        <p>{t.timing}</p>
        <aside className="border rounded-xl p-4 space-y-3">
          <p>{t.review} · {t.bus}</p>
          <a className="underline" href="https://osea.com.cy/en/bus-routes/">OSEA 101 / 102</a> · <a className="underline" href="https://osea.com.cy/en/bus-routes-stops-en/">OSEA · {t.stops}</a>
          <p>{t.safe}</p>
          <a className="underline" href="https://www.dom.org.cy/FORECAST/sea_b_en.html">{t.sea}</a> · <a className="underline" href="https://www.gov.cy/media/sites/24/2025/07/TRIPTIXO-SWIM-ENG.pdf">{t.safety}</a> · <a className="underline" href="https://www.gov.cy/amyna/anakoinosi-tou-ksed-anaforika-me-epicheirisi-erevnas-kai-diasosis-stin-periochi-ton-thalassinon-spilion-agias-napas/">{t.cliff}</a>
        </aside>
        {routes.map((r,i)=><section id={'tour-'+r.id} key={r.id} className="scroll-mt-20 space-y-4">
          <h2 className="font-display text-3xl pl-3" style={{borderLeft:'6px solid '+r.color}}>{r.id}. {names[i][0]} · {r.hours} {t.hour}</h2>
          <p>{names[i][1]}</p>
          <ol className="space-y-3" start={r.stops[0].n}>
            {r.stops.map(s=>{
              const p = places.find(item=>item.slug===s.slug)!;
              const info = p.text[locale];
              return <li key={s.n} className="rounded-xl border p-4 space-y-2">
                <h3 className="font-bold text-xl">{s.n}. <a className="underline" href={path(locale,p.slug)}>{info.name}</a></h3>
                <p>{s.n===15?t.late:[3,9,12,14].includes(s.n)?t.noon:t.period} · {s.walk?t.walk:t.car} {s.travel} {t.min} · {t.stay} {s.stay} {t.min}</p>
                <p>{info.body}</p>
                <p>{info.fee || t.free} <a href={p.source} className="underline">{t.paid}</a></p>
              </li>;
            })}
          </ol>
          <p>{t.back} · {r.id===1?t.walk:t.car} {r.back} {t.min}</p>
          {r.id === 2 && (
            <aside className="rounded-2xl border-2 border-teal-700 bg-white p-4 text-slate-950 space-y-3 sm:p-6">
              <h3 className="text-xl font-bold">{t.excursion.heading}</h3>
              <p>{t.excursion.service}</p>
              <p>{t.excursion.plan}</p>
              <p className="font-semibold" id="viator-disclosure">{t.excursion.disclosure}</p>
              <a
                href={'https://www.viator.com/tours/Larnaca/Spectacular-Day-in-Cape-Greko/d22376-432203P1?pid=P00339361&mcid=42383&medium=link&campaign=capecavogreco-com'}
                rel="sponsored noopener noreferrer"
                aria-describedby="viator-disclosure"
                className="flex min-h-[64px] w-full items-center justify-center rounded-xl bg-teal-900 px-4 py-4 text-center text-lg font-bold text-white hover:bg-slate-950 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-blue-800"
              >
                {t.excursion.button}
              </a>
            </aside>
          )}
        </section>)}
        <p className="border-y py-5">{t.tips}</p>
        <section>
          <h2 className="font-display text-3xl">FAQ</h2>
          {[[t.q1,t.f1],[t.q2,t.f2],[t.q3,t.f3],[t.q4,t.f4]].map(([q,a])=>
            <details key={q} className="py-3 border-b"><summary className="cursor-pointer font-bold py-2">{q}</summary><p>{a}</p></details>)}
        </section>
      </div>
    </main>
    <Footer/>
  </>;
}
