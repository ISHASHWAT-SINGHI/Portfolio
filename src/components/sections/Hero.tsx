import { CONTACT, IDENTITY } from '@/lib/constants';
import ArenaHint from './ArenaHint';

const NAV = [
  { href: '#projects', label: 'Projects' },
  { href: '#stack', label: 'Stack' },
  { href: '#contact', label: 'Contact' },
];

export default function Hero() {
  const [first, last] = IDENTITY.name.split(' ');

  return (
    <section data-arena id="top" className="flex min-h-svh flex-col">
      <header className="wrap flex justify-end pt-6">
        <nav aria-label="Main" className="flex gap-6 text-lg">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="link py-2">
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <div className="wrap flex flex-1 flex-col justify-between gap-10 pt-6 pb-10">
        <div>
          <h1 className="font-stencil text-[clamp(4.9rem,min(15.5vw,24svh),13.5rem)] leading-[0.85] font-black uppercase">
            {first} <span className="block md:inline">{last}</span>
          </h1>
          <div className="mt-6 flex justify-between gap-12">
            <p className="max-w-md text-2xl leading-tight font-semibold text-balance lg:text-3xl">
              {IDENTITY.headline}
            </p>
            <div className="hidden md:block">
              <ArenaHint />
            </div>
          </div>
        </div>

        <div className="max-w-sm">
          <p className="hidden text-lg leading-snug font-medium md:block">{IDENTITY.intro}</p>
          <div className="mb-6 md:hidden">
            <ArenaHint />
          </div>
          <div className="flex flex-wrap items-center gap-6 text-lg md:mt-5">
            <a href="#projects" className="button">
              See my projects
            </a>
            <a href={CONTACT.resume} className="link">
              Resume (PDF)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
