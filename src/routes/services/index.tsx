import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { services, seoLandingPages } from "@/data/site";
import { buildSeoMeta, buildCanonical, buildBreadcrumb } from "@/lib/seo";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: buildSeoMeta({
      title: "Building Services Croydon — 11 Trades, One Team | ARZ",
      description:
        "Renovations, extensions, loft conversions, garage conversions, kitchens, bathrooms, plumbing, electrical, roofing, plastering, tiling and decorating across Croydon & South London.",
      path: "/services",
    }),
    links: buildCanonical("/services"),
    scripts: buildBreadcrumb([{ name: "Home", path: "/" }, { name: "Services" }]),
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Do"
        title="11 Services. One Team. One Contract."
        subtitle="House renovations, extensions, loft conversions, garage conversions, kitchens, bathrooms, plumbing, electrical, roofing, plastering and decorating — all managed by ARZ Construction from start to finish."
        breadcrumb="Services"
      />

      <section className="py-16 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Our Expertise"
              title="Services Built Around Your Home"
              subtitle="Whether you need a single bathroom refit or a complete property transformation, our experienced team handles structure, services and finishes under one contract."
            />
          </Reveal>

          <div className="mt-14 space-y-16">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={i * 60}>
                <div
                  className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                    i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="overflow-hidden rounded-xl shadow-card">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      width={1400}
                      height={1000}
                      className="size-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 items-center justify-center rounded-md bg-yellow font-display text-sm font-extrabold text-navy">
                        {service.number}
                      </span>
                      <h2 className="text-2xl font-extrabold sm:text-3xl">{service.title}</h2>
                    </div>
                    <p className="mt-4 leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                    <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                      {service.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-center gap-2.5 text-sm font-semibold text-navy"
                        >
                          <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-yellow-soft">
                            <Check className="size-3 text-navy" aria-hidden="true" />
                          </span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* LOCAL SERVICE PAGES — internal linking for Croydon / Bromley intent */}
      <section className="border-y border-border bg-blue-tint py-16">
        <div className="container-x">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Croydon &amp; Bromley Service Pages</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Detailed pages for our most-requested projects, with local guidance, typical costs and
            answers to the questions homeowners ask most often.
          </p>
          <ul className="mt-7 flex flex-wrap gap-2.5">
            {seoLandingPages.map((page) => (
              <li key={page.slug}>
                <Link
                  to="/services/$slug"
                  params={{ slug: page.slug }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-4 py-2 text-xs font-bold text-navy transition-colors hover:border-bright hover:text-bright"
                >
                  {page.title} <ArrowRight className="size-3" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection />
    </>
  );
}
