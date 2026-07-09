import {
  ConversionCTA,
  DealGrid,
  LogoCloud,
  PageHero,
  Section,
  SectionHeading,
  BuyerIcon,
} from "@/components/Blocks";
import { ArrowRight, Check } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import {
  clientLogos,
  deals,
  homeMeta,
  testimonials,
  buyerHubCards,
} from "@/data/site";
import { Link } from "react-router";

const engagementModels = [
  {
    number: "01",
    title: (
      <>
        Internal Business
        <br />
        Development
      </>
    ),
    path: "/services/internal-business-development",
    body: "We place a trained and managed Business Development rep into your organization.",
    bullets: [
      "Branded as your firm in all outreach",
      "Integration with your team and systems",
      "Mandate-specific outreach architecture",
      "Covers proprietary and banked deals",
    ],
  },
  {
    number: "02",
    title: (
      <>
        Fractional Business
        <br />
        Development
      </>
    ),
    path: "/services/fractional-business-development",
    body: "Elite origination capability without the cost of building it internally. Our team, your mandate, scaled output.",
    bullets: [
      "Branded as our firm to maintain confidentiality",
      "Scaled, multichannel proprietary outbound",
      "Mandate-specific outreach architecture",
      "Weekly pipeline reviews and reporting",
    ],
  },
  {
    number: "03",
    title: (
      <>
        Buy-Side M&amp;A
        <br />
        Advisory
      </>
    ),
    path: "/services/buy-side-ma-advisory",
    body: "From mandate definition to LOI negotiation, clients come to us for in-the-market advisory.",
    bullets: [
      "Sourcing tools and data",
      "Mandate definition",
      "Negotiations, structuring, and implementation",
      "Growth, integration, AI, and sourcing advisory",
    ],
  },
];

function SplitHeading({
  eyebrow,
  title,
  body,
  className,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  className?: string;
}) {
  return (
    <div className={`grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end ${className ?? ""}`}>
      <div>
        <p className="label flex items-center gap-3 text-goldDark">
          <span className="h-px w-8 shrink-0 bg-current opacity-70" aria-hidden="true" />
          {eyebrow}
        </p>
        <h2 className="mt-4 font-heading text-3xl leading-tight text-navy md:text-5xl text-balance">{title}</h2>
      </div>
      {body ? <p className="text-base leading-8 text-navy/65 lg:pb-1 md:text-lg">{body}</p> : null}
    </div>
  );
}

function SourcingMapEmbed() {
  return (
    <iframe
      title="2025 Sourcing Map"
      src="/assets/sourcing-map.html"
      sandbox="allow-scripts allow-same-origin"
      className="block h-[920px] w-full overflow-hidden rounded-lg border border-white/10 bg-navy sm:h-[850px] md:h-[770px] lg:h-[710px] xl:h-[670px]"
      loading="eager"
    />
  );
}

export default function HomePage() {
  usePageMeta(homeMeta);

  return (
    <>
      <PageHero
        eyebrow="Serious about buying a business?"
        title={
          <>
            The Best Businesses Sell Before They&rsquo;re Listed.{" "}
            <em className="not-italic text-gold">
              We&rsquo;ll Get Them To You Before They Hit The Market.
            </em>
          </>
        }
        lead={
          <>
            <strong className="font-semibold text-ivory">
              Over $500M in off-market deals sourced.
            </strong>{" "}
            We find, contact, and qualify off-market business owners that match
            your exact buy box - no brokers, no auctions, no wasted time.
          </>
        }
        media
      />

      <Section tone="ivory" className="py-10 md:py-14">
        <LogoCloud logos={clientLogos} label="Trusted by active lower middle market buyers" />
      </Section>

      <Section tone="parchment">
        <SplitHeading
          eyebrow="Proprietary Deals Sourced"
          title="Representative opportunities surfaced for active buyers"
          body="The work is mandate-specific: market mapping, direct owner outreach, qualification, and handoff to the buyer."
          className="mb-12"
        />
        <DealGrid deals={deals} />
      </Section>

      <Section tone="navy" className="py-0 md:py-0 lg:py-0">
        <SourcingMapEmbed />
      </Section>

      <Section tone="white">
        <SplitHeading
          eyebrow="What We Do"
          title="Three ways to plug us into your deal team"
          body="Every OutSearched engagement is built around how you want to operate. We can be invisible, named, or fully embedded."
          className="mb-12"
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {engagementModels.map((model) => (
            <Link
              key={model.number}
              to={model.path}
              className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-navy/10 bg-ivory p-7 transition duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl"
            >
              <span
                className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-gold to-goldLight transition-transform duration-500 group-hover:scale-x-100"
                aria-hidden="true"
              />
              <span className="font-heading text-6xl leading-none text-navy/10 transition-colors duration-300 group-hover:text-gold/40">
                {model.number}
              </span>
              <h3 className="mt-5 font-heading text-3xl leading-tight text-navy">{model.title}</h3>
              <p className="mt-4 text-base leading-8 text-navy/64">{model.body}</p>
              <ul className="mt-6 grid gap-3 border-t border-navy/10 pt-6">
                {model.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-sm leading-6 text-navy/68">
                    <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full border border-gold text-gold">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <span className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-bold text-goldDark">
                Explore service
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="navy">
        <SectionHeading
          eyebrow="Who We Serve"
          title="Built for institutional buyers who need to source like one"
          body="Every buyer type has a different mandate, timeline, and economics. We tailor the sourcing motion to each."
          align="center"
          light
          className="mb-12"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {buyerHubCards.map(({ title, label }) => (
            <Link
              key={title}
              to={label}
              className="group flex items-center gap-4 rounded-lg border border-white/10 bg-white/5 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-gold/50 hover:bg-white/10"
            >
              <BuyerIcon title={title} className="shrink-0 border-gold/40 bg-gold/10 text-gold" />
              <h3 className="flex-1 font-heading text-xl leading-snug text-ivory">{title}</h3>
              <ArrowRight
                className="size-4 shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="parchment">
        <SectionHeading eyebrow="From Our Clients" title="In their own words" align="center" className="mb-12" />
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="flex h-full flex-col rounded-lg border border-navy/10 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-lg"
            >
              <span className="font-heading text-6xl leading-[0.6] text-gold" aria-hidden="true">
                &ldquo;
              </span>
              <p className="mt-4 font-heading text-2xl text-navy">{testimonial.title}</p>
              <blockquote className="mt-3 flex-1 text-sm leading-7 text-navy/65">
                "{testimonial.quote}"
              </blockquote>
              <figcaption className="mt-6 border-t border-navy/10 pt-5">
                <p className="font-bold text-navy">{testimonial.name}</p>
                <p className="text-sm text-navy/55">{testimonial.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <ConversionCTA />
    </>
  );
}
