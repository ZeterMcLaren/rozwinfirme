import Concept from '@/components/Concept';
import Deliverables from '@/components/Deliverables';
import Faq from '@/components/Faq';
import Footer from '@/components/Footer';
import Founder from '@/components/Founder';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Metrics from '@/components/Metrics';
import MobileCtaBar from '@/components/MobileCtaBar';
import Pillars from '@/components/Pillars';
import Portfolio from '@/components/Portfolio';
import Problems from '@/components/Problems';
import Process from '@/components/Process';
import { HERO_PHOTO } from '@/content';

export default function HomePage() {
  return (
    <div id="top">
      <Header />
      <main>
        <Hero />
        {!HERO_PHOTO && <Founder />}
        <Problems />
        <Pillars />
        <Concept />
        <Deliverables />
        <Process />
        <Metrics />
        <Portfolio />
        <Faq />
      </main>
      <Footer />
      <MobileCtaBar />
    </div>
  );
}
