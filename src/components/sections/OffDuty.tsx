import { COMMUNITY, FIGHTS } from '@/lib/constants';

export default function OffDuty() {
  return (
    <section id="off-duty" className="bg-sky py-24 md:py-28">
      <div className="wrap">
        <h2 className="title">Away from the keyboard</h2>
        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="font-stencil text-3xl font-black">Combat robotics</h3>
            <ul className="mt-4">
              {FIGHTS.map((fight) => (
                <li key={fight.event} className="grid grid-cols-[3.5rem_1fr] border-t-2 border-ink py-3 text-lg">
                  <span className="font-semibold">{fight.result}</span>
                  <span>
                    <span className="font-semibold">{fight.bout}</span>
                    <span className="block">{fight.event}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-stencil text-3xl font-black">Teaching and community</h3>
            <ul className="mt-4">
              {COMMUNITY.map((item) => (
                <li key={item} className="border-t-2 border-ink py-3 text-lg">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
