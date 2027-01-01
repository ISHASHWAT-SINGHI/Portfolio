import { TRACE } from '@/lib/constants';

export default function RequestTrace() {
  return (
    <section id="trace" className="bg-ink py-24 text-steel md:py-32">
      <div className="wrap">
        <h2 className="title max-w-5xl text-arena">{TRACE.title}</h2>
        <p className="mt-10 inline-block bg-arena px-4 py-2 font-stencil text-3xl font-black text-ink md:text-4xl">
          {TRACE.request}
        </p>
        {/* A line runs from the request through every step: down on phones, across on desktop. */}
        <ol className="ml-4 grid border-l-4 border-arena lg:ml-0 lg:grid-cols-5 lg:gap-6 lg:border-l-0">
          {TRACE.steps.map((step) => (
            <li
              key={step.name}
              className="relative pt-8 pl-8 lg:mt-10 lg:border-t-4 lg:border-arena lg:pl-0"
            >
              <span
                aria-hidden="true"
                className="absolute top-10 -left-3 size-5 bg-arena lg:-top-3 lg:left-0"
              />
              <h3 className="font-stencil text-3xl leading-none font-black text-balance">{step.name}</h3>
              <p className="mt-3 max-w-md text-lg leading-normal">{step.detail}</p>
            </li>
          ))}
        </ol>
        <p className="mt-14 text-xl font-semibold">{TRACE.size}</p>
      </div>
    </section>
  );
}
