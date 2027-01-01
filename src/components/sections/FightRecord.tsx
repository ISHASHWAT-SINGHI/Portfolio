import { FIGHTS } from '@/lib/constants';

export default function FightRecord() {
  return (
    <section id="record" className="bg-ink py-24 text-steel md:py-32">
      <div className="wrap">
        <h2 className="title text-arena">Fight record</h2>
        <ol className="mt-12 md:mt-16">
          {FIGHTS.map((fight) => (
            <li
              key={fight.event}
              className="grid items-baseline gap-x-8 gap-y-1 border-t border-steel/30 py-6 md:grid-cols-[7rem_1fr_auto]"
            >
              <span className="font-stencil text-3xl font-black text-arena md:text-4xl">
                {fight.result}
              </span>
              <span className="font-stencil text-4xl leading-none font-black text-balance md:text-6xl">
                {fight.bout}
              </span>
              <span className="text-lg md:text-right">
                {fight.event}, {fight.year}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
