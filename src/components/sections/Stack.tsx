import { STACK } from '@/lib/constants';

export default function Stack() {
  return (
    <section data-arena id="stack" className="flex min-h-svh items-center py-24">
      <div className="wrap">
        <div className="max-w-2xl bg-steel p-6 md:p-10">
          <h2 className="title">What I work with</h2>
          <dl className="mt-8">
            {STACK.map((row) => (
              <div
                key={row.label}
                className="grid gap-x-6 border-t-2 border-ink py-3 text-lg leading-snug sm:grid-cols-[9rem_1fr]"
              >
                <dt>{row.label}</dt>
                <dd className="font-semibold">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
