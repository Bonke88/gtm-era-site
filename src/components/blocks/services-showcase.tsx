import { h } from 'preact';
import { ChevronRight } from 'lucide-preact';
import { DashedLine } from '@/components/DashedLine';

const services = [
  {
    title: "AI-Powered Automation",
    description: "Claude Code workflows that adapt to your RevOps needs."
  },
  {
    title: "Seamless Integrations",
    description: "Connect n8n, Clay, HubSpot, and your entire stack."
  },
  {
    title: "Data Enrichment",
    description: "Automated lead scoring and territory routing."
  },
  {
    title: "Lead Routing Intelligence",
    description: "Intelligent lead distribution and territory management."
  },
  {
    title: "API Orchestration",
    description: "Complex integrations, data transformation, real-time sync."
  },
  {
    title: "Rapid Prototyping",
    description: "Loveable development, proof-of-concept builds."
  }
];

export const ServicesShowcase = () => {
  return (
    <section className="pb-28 lg:pb-32">
      <div className="container">
        {/* Top dashed line with text - EXACT Mainline pattern */}
        <div className="relative flex items-center justify-center">
          <DashedLine className="text-muted-foreground" />
          <span className="bg-muted text-muted-foreground absolute px-3 font-mono text-sm font-medium tracking-wide max-md:hidden">
            AUTOMATE ONCE. SCALE FOREVER.
          </span>
        </div>

        {/* Content - EXACT Mainline pattern */}
        <div className="mx-auto mt-10 grid max-w-4xl items-center gap-3 md:gap-0 lg:mt-24 lg:grid-cols-2">
          <h2 className="text-2xl tracking-tight md:text-4xl lg:text-5xl">
            What We Build
          </h2>
          <p className="text-muted-foreground leading-snug">
            TechRevOps is built on the principles that make RevOps teams successful: intelligent automation, seamless integrations, and always aiming for deployment within 48 hours. From strategy to execution, we transform manual workflows into automated systems.
          </p>
        </div>

        {/* Compact 2x3 Grid - All 6 Cards */}
        <div className="mt-8 md:mt-12 lg:mt-20 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {services.map((service) => (
            <a
              key={service.title}
              href="#contact"
              className="group rounded-xl border bg-card text-card-foreground p-5 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <h3 className="font-display text-lg leading-tight font-semibold tracking-tight mb-2">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-snug">
                    {service.description}
                  </p>
                </div>
                <div className="shrink-0">
                  <ChevronRight className="size-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
