import { BUILDS } from '@/lib/constants';

export default function Builds() {
  return (
    <section id="projects" className="bg-steel py-24 md:py-32">
      <div className="wrap">
        <h2 className="title">Projects, and the hard part of each</h2>
        <div className="mt-12 md:mt-20">
          {BUILDS.map((build) => (
            <article
              key={build.title}
              className="grid gap-x-12 gap-y-6 border-t-2 border-ink py-10 md:grid-cols-12 md:py-14"
            >
              <div className="md:col-span-4">
                <h3 className="font-stencil text-4xl leading-[0.95] font-black text-balance md:text-5xl">
                  {build.title}
                </h3>
                <p className="mt-4 flex gap-6 text-lg">
                  <a href={build.github} className="link" aria-label={`${build.title} code on GitHub`}>
                    Code
                  </a>
                  {build.live && (
                    <a href={build.live} className="link" aria-label={`${build.title} live site`}>
                      Live site
                    </a>
                  )}
                </p>
              </div>
              <div className="md:col-span-8">
                <p className="max-w-[62ch] text-xl leading-normal">{build.summary}</p>
                <div className="mt-6 max-w-[66ch] bg-ink p-5 text-steel md:p-6">
                  <h4 className="font-stencil text-2xl font-black text-arena">The hard part</h4>
                  <p className="mt-2 text-lg leading-normal">{build.hardPart}</p>
                </div>
                <p className="mt-5 font-medium">{build.tech}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
