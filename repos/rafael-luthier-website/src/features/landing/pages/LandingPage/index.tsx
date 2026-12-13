import Diagnostic from '../../components/Diagnostic';
import Faq from '../../components/Faq';
import FinalCta from '../../components/FinalCta';
import Footer from '../../components/Footer';
import Hero from '../../components/Hero';
import Instruments from '../../components/Instruments';
import Repair from '../../components/Repair';
import ServiceTicker from '../../components/ServiceTicker';
import SiteHeader from '../../components/SiteHeader';
import Steps from '../../components/Steps';

/** Landing page: marca, serviços, instrumentos, processo, reparos, dúvidas e chamada final. */
export default function LandingPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <ServiceTicker />
        <Diagnostic />
        <Instruments />
        <Steps />
        <Repair />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
