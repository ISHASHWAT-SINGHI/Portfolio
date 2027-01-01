import Arena from '@/components/arena/Arena';
import Hero from '@/components/sections/Hero';
import Tape from '@/components/sections/Tape';
import FightRecord from '@/components/sections/FightRecord';
import Builds from '@/components/sections/Builds';
import Outside from '@/components/sections/Outside';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <>
      <Arena />
      <main className="relative">
        <Hero />
        <Tape />
        <FightRecord />
        <Builds />
        <Outside />
        <Contact />
      </main>
    </>
  );
}
