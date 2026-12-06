import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { Header } from "@/components/Header";
import { Placeholder } from "@/components/Placeholder";
import {
  faqs,
  heroBadges,
  helpPoints,
  nav,
  programs,
  site,
  stats,
  testimonials,
  transformations,
} from "@/content/site";

function SectionTitle({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <h2 className="max-w-md text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      {sub && <p className="max-w-sm text-muted">{sub}</p>}
    </div>
  );
}

function BookButton({ children = "Book a discovery call" }: { children?: React.ReactNode }) {
  return (
    <a
      href={site.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper hover:bg-ink/85"
    >
      {children} <span aria-hidden>→</span>
    </a>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" className="mx-auto max-w-6xl px-5">
        {/* Hero */}
        <section className="pt-10 md:pt-16">
          <div className="grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="mb-4 inline-block rounded-full bg-lime px-3 py-1 text-xs font-semibold">
                Online 1:1 coaching
              </p>
              <h1 className="text-4xl leading-[1.05] font-extrabold tracking-tight md:text-6xl">
                Lose 5–10 kg and get toned in 90 days
              </h1>
              <p className="mt-5 max-w-md text-lg text-muted">
                Nutrition and fat loss coaching for busy women, with real support for PCOD and
                thyroid.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <BookButton />
                <a href="#programs" className="text-sm font-semibold underline underline-offset-4">
                  See programs
                </a>
              </div>
            </div>
            {site.heroImage ? (
              <Image
                src={site.heroImage}
                alt="Simranjeet Singh, FitWithJeet coach"
                width={1256}
                height={1408}
                priority
                className="aspect-[4/5] w-full rounded-3xl object-cover"
              />
            ) : (
              <Placeholder
                label="Hero photo: add Instagram image"
                className="aspect-[4/5] w-full"
              />
            )}
          </div>

          <div className="mt-10 flex flex-col justify-between gap-2 rounded-2xl bg-ink px-6 py-4 text-sm text-paper md:flex-row">
            {heroBadges.map((b) => (
              <span key={b}>{b}</span>
            ))}
          </div>

          <p
            aria-hidden
            className="mt-8 text-center text-[17vw] leading-none font-extrabold tracking-tighter text-ink/[0.05] select-none lg:text-[190px]"
          >
            FitWithJeet
          </p>

          <div className="grid grid-cols-3 border-y border-line py-8 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-extrabold md:text-5xl">{s.value}</p>
                <p className="mt-1 text-xs text-muted md:text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24">
          <SectionTitle
            title="What my clients say"
            sub="Real words from women who changed their habits and their health."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <figure key={i} className="flex flex-col rounded-3xl bg-white p-6">
                <Placeholder label="Client photo" className="mb-5 aspect-square w-16 rounded-full! p-0! [&>span]:hidden" />
                <blockquote className="flex-1 text-muted italic">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex justify-between text-sm">
                  <span className="font-semibold">{t.name}</span>
                  <span className="text-muted">{t.when}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-24 py-12">
          <div className="grid gap-10 md:grid-cols-2">
            {site.coachImage ? (
              <Image
                src={site.coachImage}
                alt="Simranjeet Singh, nutrition coach"
                width={950}
                height={1192}
                className="aspect-[4/5] w-full rounded-3xl object-cover"
              />
            ) : (
              <Placeholder label="Coach photo" className="aspect-[4/5] w-full" />
            )}
            <div className="flex flex-col justify-center">
              <p className="text-sm font-semibold text-muted">Meet your coach</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
                Hi, I&apos;m Jeet
              </h2>
              <div className="mt-6 space-y-4 text-muted">
                <p>
                  I&apos;m Simranjeet Singh, a certified nutritionist who helps busy women lose
                  weight, get toned and feel in control of their health again.
                </p>
                <p>
                  I once struggled with binge eating myself. Finding a strong personal reason to
                  change, and later becoming a dad, is what kept me on track. I believe everyone
                  can find their own reason too.
                </p>
                <p>
                  So my coaching goes beyond a diet chart. Together we build simple habits around
                  the food you love, so the results last long after the program ends.
                </p>
              </div>
              <h3 className="mt-8 text-lg font-bold">Certifications</h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-white p-5 text-sm font-medium">
                  MNU Certified Nutritionist (UK)
                </div>
                <div className="rounded-2xl border border-dashed border-muted/40 p-5 text-sm text-muted">
                  Add another certification
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Transformations */}
        <section id="results" className="scroll-mt-24 py-24">
          <SectionTitle
            title="Real life transformations"
            sub="Clients who trusted the process and built results that last."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {transformations.map((t, i) => (
              <figure key={t.image}>
                <Image
                  src={t.image}
                  alt={`Client before and after transformation ${i + 1}`}
                  width={1120}
                  height={1100}
                  className="aspect-square w-full rounded-3xl object-cover"
                />
                {t.caption && (
                  <figcaption className="mt-3 text-sm font-semibold">{t.caption}</figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>

        {/* How I help */}
        <section className="rounded-[2rem] bg-ink px-6 py-16 text-paper md:px-12">
          <div className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
            <div>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">How can I help you?</h2>
              <p className="mt-4 text-paper/70">
                A clear plan, built for your body and your routine, with someone in your corner
                every week.
              </p>
              <div className="mt-8">
                <a
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-full bg-lime px-6 py-3 text-sm font-semibold text-ink hover:bg-lime/85"
                >
                  Book a call →
                </a>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {helpPoints.map((p, i) => (
                <div key={p.title} className="rounded-2xl bg-white/[0.06] p-6">
                  <p className="text-sm text-lime">{String(i + 1).padStart(3, "0")}</p>
                  <h3 className="mt-6 text-lg font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm text-paper/70">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Programs */}
        <section id="programs" className="scroll-mt-24 py-24">
          <SectionTitle title="Programs" sub="Pick the support you need. Every plan is 1:1." />
          <div className="grid gap-5 md:grid-cols-3">
            {programs.map((p) => (
              <div
                key={p.name}
                className={`flex flex-col rounded-3xl p-7 ${
                  p.featured ? "bg-lime" : "bg-white"
                }`}
              >
                <h3 className="text-xl font-bold">{p.name}</h3>
                <p className="mt-4 text-2xl font-extrabold">{p.price}</p>
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-2">
                      <span aria-hidden>✓</span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="mt-8 rounded-full bg-ink py-3 text-center text-sm font-semibold text-paper hover:bg-ink/85"
                >
                  Get in touch
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 pb-24">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                Ready to transform your life?
              </h2>
              <p className="mt-4 max-w-sm text-muted">
                Tell me about your goals, or book a free discovery call to see if coaching is a
                good fit.
              </p>
              <div className="mt-8 space-y-2 text-sm">
                <p className="font-semibold">Reach me through</p>
                <p>
                  <a href={site.instagram} className="underline underline-offset-4">
                    Instagram {site.instagramHandle}
                  </a>
                </p>
                {site.email && (
                  <p>
                    <a href={`mailto:${site.email}`} className="underline underline-offset-4">
                      {site.email}
                    </a>
                  </p>
                )}
              </div>
              <div className="mt-8">
                <BookButton />
              </div>
            </div>
            <ContactForm />
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-24 pb-24">
          <SectionTitle title="Frequently asked questions" />
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
                  {f.q}
                  <span className="text-2xl transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-2xl text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-ink text-paper">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-14 md:flex-row md:justify-between">
          <div>
            <p className="text-2xl font-extrabold">FitWithJeet</p>
            <p className="mt-2 max-w-xs text-sm text-paper/60">{site.tagline}</p>
          </div>
          <nav className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm">
            {[...nav, { label: "Contact", href: "#contact" }].map((n) => (
              <a key={n.href} href={n.href} className="text-paper/70 hover:text-paper">
                {n.label}
              </a>
            ))}
          </nav>
          <div className="text-sm text-paper/70">
            <a href={site.instagram} className="hover:text-paper">
              {site.instagramHandle}
            </a>
          </div>
        </div>
        <p className="border-t border-paper/10 py-5 text-center text-xs text-paper/40">
          © 2026 FitWithJeet. All rights reserved.
        </p>
      </footer>
    </>
  );
}
