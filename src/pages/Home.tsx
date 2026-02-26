import { Hero } from '../components/home/Hero';
import { NewsBanner } from '../components/home/NewsBanner';
import { DepartureBoard } from '../components/home/DepartureBoard';
import { RouteMap } from '../components/home/RouteMap';
import { JourneyExperience } from '../components/home/JourneyExperience';
import { DestinationGrid } from '../components/home/DestinationGrid';
import { TrainVsFlight } from '../components/home/TrainVsFlight';
import { WhySnalltaget } from '../components/home/WhySnalltaget';
import { Testimonials } from '../components/home/Testimonials';
import { KrogenTeaser } from '../components/home/KrogenTeaser';

export function Home() {
  return (
    <>
      <Hero />
      <NewsBanner />
      <DepartureBoard />
      <RouteMap />
      <JourneyExperience />
      <DestinationGrid />
      <TrainVsFlight />
      <WhySnalltaget />
      <Testimonials />
      <KrogenTeaser />
    </>
  );
}
