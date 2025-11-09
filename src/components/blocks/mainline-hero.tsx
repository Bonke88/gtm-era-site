import { h } from 'preact';
import { ArrowRight, Zap, Workflow, Database, Users } from 'lucide-preact';
import { Button } from '@/components/ui/button';
import { DashedLine } from '@/components/DashedLine';

const features = [
  {
    title: "AI-Powered Automation",
    description: "Claude Code workflows that adapt to your RevOps needs.",
    icon: Zap,
  },
  {
    title: "Seamless Integrations",
    description: "Connect n8n, Clay, HubSpot, and your entire stack.",
    icon: Workflow,
  },
  {
    title: "Data Enrichment",
    description: "Automated lead scoring and territory routing.",
    icon: Database,
  },
  {
    title: "Expert Implementation",
    description: "From strategy to deployment in 48 hours.",
    icon: Users,
  },
];

export const MainlineHero = () => {
  return (
    <section className="py-28 lg:py-32 lg:pt-44">
      <div className="container flex flex-col justify-between gap-8 md:gap-14 lg:flex-row lg:gap-20">
        {/* Left side - Main content */}
        <div className="flex-1">
          <h1 className="text-foreground max-w-160 text-3xl tracking-tight md:text-4xl lg:text-5xl">
            Your Technical Right-Hand for RevOps
          </h1>

          <p className="text-muted-foreground text-xl mt-5 md:text-3xl">
            Expert implementation of Claude Code, n8n, Clay, and modern automation workflows. From strategy to deployment in 48 hours.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 lg:flex-nowrap">
            <Button asChild>
              <a href="#contact">
                Get Started
              </a>
            </Button>
            <Button
              variant="outline"
              className="from-background h-auto gap-2 bg-linear-to-r to-transparent shadow-md"
              asChild
            >
              <a href="/guides" className="max-w-56 truncate text-start md:max-w-none">
                Browse Implementation Guides
                <ArrowRight className="stroke-3" />
              </a>
            </Button>
          </div>
        </div>

        {/* Right side - Features */}
        <div className="relative flex flex-1 flex-col justify-center space-y-5 max-lg:pt-10 lg:pl-10">
          <DashedLine
            orientation="vertical"
            className="absolute top-0 left-0 max-lg:hidden"
          />
          <DashedLine
            orientation="horizontal"
            className="absolute top-0 lg:hidden"
          />

          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="flex gap-2.5 lg:gap-5">
                <Icon className="text-foreground mt-1 size-4 shrink-0 lg:size-5" />
                <div>
                  <h2 className="font-text text-foreground font-semibold">
                    {feature.title}
                  </h2>
                  <p className="text-muted-foreground max-w-76 text-sm">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
