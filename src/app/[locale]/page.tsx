import { HomeSchema } from '@/data/home-seo';
export { generateMetadata } from '@/data/home-seo';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import BasicInfo from '@/components/BasicInfo';
import HoursSection from '@/components/HoursSection';
import TicketsSection from '@/components/TicketsSection';
import TransportSection from '@/components/TransportSection';
import FacilitiesSection from '@/components/FacilitiesSection';
import InfoSection from '@/components/InfoSection';
import NearbySection from '@/components/NearbySection';
import AyiaNapaSection from '@/components/AyiaNapaSection';
import RouteSection from '@/components/RouteSection';
import AttractionsSection from '@/components/AttractionsSection';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import MapEmbed from '@/components/MapEmbed';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HomeSchema locale={locale} />
      <Header />
      <main className="[overflow-wrap:anywhere]">
        <Hero />
        <Intro />
        <BasicInfo />
        <HoursSection />
        <TicketsSection />
        <TransportSection />
        <FacilitiesSection />
        <InfoSection />
        <NearbySection />
        <AyiaNapaSection />
        <RouteSection />
        <AttractionsSection />
        <Gallery />
        <Reviews />
        <FAQSection />
        <MapEmbed />
      </main>
      <Footer />
    </>
  );
}
