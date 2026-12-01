import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Work from '@/components/Work';
import Playreel from '@/components/Playreel';
import Images from '@/components/Images';
import Spread from '@/components/Spread';
import Story from '@/components/Story';
import SmoothScroll from '@/components/SmoothScroll';

export default function Home() {
  return (
    <SmoothScroll>
      <Header />
      <main className="relative bg-[#070707]">
        {/* Curtain layer (z-10) that lifts up to reveal the sticky footer below */}
        <div className="relative z-10 bg-white">
          <Hero />
          <Work />
          <Playreel />
          <Images />
          <Spread />
        </div>

        {/* Sticky Curtain-Reveal Footer (z-0) */}
        <Story />
      </main>
    </SmoothScroll>
  );
}
