import { Link } from "react-router";
import {
  ArrowRight,
  CalendarClock,
  Check,
  Cpu,
  Handshake,
  Megaphone,
  Radio,
  ShieldCheck,
  TrendingUp,
  UserRound,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/Button";
import { Section, SectionHeading, FAQList } from "@/components/Blocks";
import { usePageMeta } from "@/hooks/usePageMeta";
import { servicePages, clientLogos } from "@/data/site";
import { BOOKING_HASH } from "@/lib/constants";

const page = servicePages.find((item) => item.slug === "internal-business-development")!;

const whatWeDo: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: UserRound, title: "Dedicated seat", body: "A full-time BD rep dedicated to your firm, your goals, and your pipeline." },
  { icon: Workflow, title: "Managed pipeline", body: "Outreach, follow-up, and tracking handled end to end, so your calendar stays full." },
  { icon: Radio, title: "Full-channel coverage", body: "Email, LinkedIn, calls, events, and more. We meet owners where they are." },
  { icon: ShieldCheck, title: "You stay in control", body: "We operate under your brand, with your messaging, and to your standards." },
];

const impactStats: { icon: LucideIcon; value: string; label: string; detail: string }[] = [
  { icon: TrendingUp, value: "$500M+", label: "Pipeline generated", detail: "Across multiple client engagements over the past 24 months." },
  { icon: CalendarClock, value: "52x", label: "Meetings set", detail: "Average increase in qualified meetings within the first 90 days." },
  { icon: Megaphone, value: "+60", label: "Active BD campaigns", detail: "Multi-channel outreach that fills your funnel consistently." },
];

const typicalSetup = ["Works like an internal team member", "Follows your process", "Drives your results"];

const builtForPoints = [
  "Hit the market faster without the hire",
  "Scale your outreach and stay consistent",
  "Focus your team on high-value meetings",
  "Improve win rates with a stronger funnel",
];

const versusInternalHire = ["No recruiting delays or HR lift", "Lower cost, more flexibility", "Immediate impact", "No long-term overhead"];
const versusAgencies = ["We work under your brand", "Strategic, not just tactical", "Aligned with your goals", "Built for long-term wins"];

const models: { icon: LucideIcon; title: string; body: string; to: string }[] = [
  { icon: Users, title: "Fractional Business Development", body: "Part-time support with big-time impact. Perfect for lean teams or new initiatives.", to: "/services/fractional-business-development" },
  { icon: Handshake, title: "Buy-Side M&A Advisory", body: "In-the-market advisory from mandate definition through LOI for higher-value deals.", to: "/services/buy-side-ma-advisory" },
  { icon: Cpu, title: "AI Implementation", body: "Custom systems that automate research and reporting so your team moves faster.", to: "/services/ai-implementation" },
];

const faqs = [
  { question: "Who manages the rep?", answer: "OutSearched manages the rep, operating cadence, data, tools, and reporting. You get the output without the management overhead." },
  { question: "Can the rep use our email domain?", answer: "Yes. When the engagement is structured as branded internal BD, the rep operates under your firm's brand and domain." },
  { question: "How quickly can the rep start?", answer: "Most engagements begin outreach within weeks of defining your mandate and target universe." },
  { question: "Who owns the relationships and data?", answer: "You do. Everything the rep builds — pipeline, contacts, and conversations — belongs to your firm." },
];

export default function InternalBusinessDevelopment() {
  usePageMeta(page.meta);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-ivory">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(199,164,74,0.18),transparent_36%),linear-gradient(135deg,#0b1b34_0%,#10284b_50%,#08111f_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 pb-16 pt-24 sm:px-6 md:pb-20 md:pt-32 lg:grid-cols-[1fr_0.92fr] lg:gap-14 lg:px-8">
          <div>
            <p className="label mb-5 text-gold">Internal Business Development</p>
            <h1 className="font-heading text-[2.35rem] leading-[1.05] sm:text-5xl md:text-6xl text-balance">
              An internal BD <span className="text-gold">extension of your team,</span> under your brand.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-ivory/72 md:text-lg md:leading-8">
              We embed as your internal Business Development rep — executing outreach, generating qualified meetings, and building your pipeline.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to={BOOKING_HASH} size="large">
                Book A Strategy Call
              </Button>
            </div>
            <div className="mt-12">
              <p className="label text-ivory/45">Trusted by dealmakers</p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                {clientLogos.slice(0, 5).map((logo) => (
                  <div key={logo.name} className="grid h-12 w-28 place-items-center rounded-md border border-white/10 bg-white/90 px-3">
                    <img src={logo.src} alt={logo.name} className="max-h-7 w-full object-contain" loading="lazy" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-xl border border-white/10 shadow-2xl">
              <img src="/assets/ibd-hero.png" alt="A focused desk lit by a single lamp" className="aspect-[4/3] w-full object-cover" />
            </div>
            <div className="pointer-events-none absolute -inset-px rounded-xl ring-1 ring-inset ring-gold/15" />
          </div>
        </div>
      </section>

      {/* What we do */}
      <Section tone="ivory">
        <div className="max-w-3xl">
          <p className="label mb-4 text-goldDark">What We Do</p>
          <h2 className="font-heading text-3xl leading-tight text-navy md:text-5xl text-balance">
            We operate as your internal resource — focused on results.
          </h2>
          <p className="mt-5 text-base leading-8 text-navy/65 md:text-lg">
            We embed with your firm as an internal resource focused on your growth. We run the outbound, build the
            pipeline, and create qualified opportunities — under your brand.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whatWeDo.map(({ icon: Icon, title, body }) => (
            <article key={title} className="rounded-lg border border-navy/10 bg-white p-6">
              <span className="grid size-11 place-items-center rounded-full border border-gold/45 bg-gold/10 text-goldDark">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-heading text-2xl leading-tight text-navy">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-navy/62">{body}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* Proven impact */}
      <Section tone="navy">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div>
            <p className="label mb-4 text-gold">Proven Impact</p>
            <h2 className="font-heading text-3xl leading-tight text-ivory md:text-5xl text-balance">Real impact. Real results.</h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-ivory/68 md:text-lg">
              We help dealmakers grow their pipeline, their brand, and their bottom line.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {impactStats.map(({ icon: Icon, value, label, detail }) => (
                <div key={label} className="flex h-full flex-col rounded-lg border border-white/10 bg-white/[0.04] p-5">
                  <Icon className="size-5 text-gold" aria-hidden="true" />
                  <p className="mt-4 font-heading text-4xl leading-none text-gold">{value}</p>
                  <p className="label mt-3 text-ivory/70">{label}</p>
                  <p className="mt-3 text-sm leading-6 text-ivory/55">{detail}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-lg border border-gold/30 bg-white/[0.03] p-6">
              <p className="label text-gold">Typical Setup</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                {typicalSetup.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-6 text-ivory/75">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-gold text-gold">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-white/10 shadow-2xl">
            <img src="/assets/ibd-summit.png" alt="A glowing trail leading to a mountain summit at dusk" className="h-full min-h-[420px] w-full object-cover lg:min-h-[560px]" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
          </div>
        </div>
      </Section>

      {/* Built for dealmakers */}
      <section className="relative overflow-hidden bg-navy py-16 text-ivory md:py-24 lg:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_0%,rgba(199,164,74,0.12),transparent_42%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="label mb-4 text-gold">Built for Dealmakers</p>
              <h2 className="font-heading text-3xl leading-tight text-ivory md:text-5xl text-balance">
                Built for firms that want a named BD seat without building one.
              </h2>
              <p className="mt-5 text-base leading-8 text-ivory/68">
                We integrate seamlessly with your team, tools, and process — so you get a senior BD function without the
                ramp.
              </p>
              <ul className="mt-8 grid gap-3">
                {builtForPoints.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-7 text-ivory/72 md:text-base">
                    <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full border border-gold text-gold">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative grid gap-5 sm:grid-cols-2">
              <ComparisonCard title="Versus internal hire" items={versusInternalHire} />
              <ComparisonCard title="Versus agencies" items={versusAgencies} />
              <span aria-hidden="true" className="absolute left-1/2 top-1/2 hidden size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-gold/40 bg-navy font-heading text-lg text-gold shadow-lg sm:grid">
                VS
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Choose your model */}
      <Section tone="ivory">
        <div className="max-w-3xl">
          <p className="label mb-4 text-goldDark">Choose Your Model</p>
          <h2 className="font-heading text-3xl leading-tight text-navy md:text-5xl text-balance">
            Flexible engagement. Real results. Your choice.
          </h2>
          <p className="mt-5 text-base leading-8 text-navy/65 md:text-lg">
            Internal BD is one of four ways we help buyers grow proprietary deal flow. Pick the model that matches your
            capacity and how you want to operate.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {models.map(({ icon: Icon, title, body, to }) => (
            <Link
              key={title}
              to={to}
              className="group rounded-lg border border-navy/10 bg-white p-6 transition hover:-translate-y-1 hover:border-gold/60 hover:shadow-lg"
            >
              <span className="grid size-11 place-items-center rounded-full border border-gold/45 bg-gold/10 text-goldDark">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-heading text-2xl leading-tight text-navy">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-navy/62">{body}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-goldDark">
                Learn more <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* Questions answered */}
      <Section tone="parchment">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <SectionHeading eyebrow="Questions Answered" title="Answers to common questions." />
          <FAQList items={faqs} />
        </div>
      </Section>

      {/* Ready to grow CTA */}
      <section className="relative overflow-hidden bg-navy text-ivory">
        <div className="absolute inset-0">
          <img src="/assets/ibd-office.png" alt="" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-[linear-gradient(110deg,#08111f_8%,rgba(11,27,52,0.82)_46%,rgba(8,17,31,0.55)_100%)]" />
        </div>
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="max-w-2xl">
            <p className="label mb-4 text-gold">Ready to Grow?</p>
            <h2 className="font-heading text-3xl leading-tight text-ivory md:text-5xl text-balance">
              Let&rsquo;s build your pipeline together.
            </h2>
            <p className="mt-5 text-base leading-8 text-ivory/72 md:text-lg">
              A stronger pipeline starts here. We build your outreach engine so you can focus on what you do best —
              closing deals and leading your firm.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to={BOOKING_HASH} size="large">
                Book A Strategy Call
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ComparisonCard({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
      <p className="label text-gold">{title}</p>
      <ul className="mt-5 grid gap-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-ivory/78">
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-gold text-gold">
              <Check className="size-3" aria-hidden="true" />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}
