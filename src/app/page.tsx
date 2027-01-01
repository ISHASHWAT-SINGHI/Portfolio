import Arena from '@/components/arena/Arena';
import Hero from '@/components/sections/Hero';
import RequestTrace from '@/components/sections/RequestTrace';
import Builds from '@/components/sections/Builds';
import Stack from '@/components/sections/Stack';
import OffDuty from '@/components/sections/OffDuty';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <>
      <Arena />
      <main className="relative">
        <Hero />
        <RequestTrace />
        <Builds />
        <Stack />
        <OffDuty />
        <Contact />
      </main>
    </>
  );
}
