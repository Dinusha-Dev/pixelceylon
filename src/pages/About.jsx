import AboutHero     from '../components/AboutHero/AboutHero';
import AboutWelcome  from '../components/AboutWelcome/AboutWelcome';
import Services      from '../components/Services/Services';
import OutboundTours from '../components/OutboundTours/OutboundTours';
import Directors     from '../components/Directors/Directors';
import HowItWorks   from '../components/HowItWorks/HowItWorks';

export default function About() {
  return (
    <>
      <AboutHero />
      <AboutWelcome />
      <Services />
      <OutboundTours />
      <Directors />
      <HowItWorks />
    </>
  );
}
