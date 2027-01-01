import { OUTSIDE } from '@/lib/constants';

export default function Outside() {
  return (
    <section id="outside" className="bg-sky py-24 md:py-32">
      <div className="wrap grid gap-12 md:grid-cols-12">
        <h2 className="title md:col-span-5">Outside the arena</h2>
        <ul className="space-y-8 md:col-span-7">
          {OUTSIDE.map((item) => (
            <li key={item.title}>
              <h3 className="font-stencil text-4xl leading-none font-black md:text-5xl">{item.title}</h3>
              <p className="mt-2 text-xl">{item.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
