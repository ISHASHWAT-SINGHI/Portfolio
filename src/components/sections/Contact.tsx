import { CONTACT, IDENTITY } from '@/lib/constants';

const LINKS = [
  { label: 'GitHub', href: CONTACT.github },
  { label: 'LinkedIn', href: CONTACT.linkedin },
  { label: 'Resume (PDF)', href: CONTACT.resume },
  { label: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s/g, '')}` },
];

export default function Contact() {
  return (
    <section data-arena id="contact" className="flex min-h-svh flex-col justify-between py-16 md:py-24">
      <div className="wrap">
        <h2 className="title max-w-5xl">Bring me something to build. Or a worthy opponent.</h2>
        <p className="mt-10">
          <a href={`mailto:${CONTACT.email}`} className="link text-xl break-all md:text-3xl">
            {CONTACT.email}
          </a>
        </p>
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-lg">
          {LINKS.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="link">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <footer className="wrap font-medium">
        <p>{IDENTITY.name}, Lucknow</p>
      </footer>
    </section>
  );
}
