import { h } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { DollarSign, MessageSquare, Zap } from 'lucide-preact';

const steps = [
  {
    icon: DollarSign,
    title: "Subscribe",
    description: "Subscribe to a plan & request RevOps work"
  },
  {
    icon: MessageSquare,
    title: "Request",
    description: "Request CRM setup, automations, integrations, reporting"
  },
  {
    icon: Zap,
    title: "Deliver",
    description: "Receive your implementation within days"
  }
];

const services = [
  "Automations",
  "Integrations",
  "Reporting",
  "Data migration",
  "Workflows",
  "Lead routing"
];

export const HowItWorks = () => {
  const [currentService, setCurrentService] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentService((prev) => (prev + 1) % services.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-12 lg:py-16 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            The way RevOps should've
            <br />
            been done in the first place
          </h2>
        </div>

        {/* 3 Steps with Rich Visual Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {/* Card 1: Subscribe */}
          <div className="relative rounded-3xl border bg-gradient-to-br from-primary/30 via-primary/20 to-primary/10 p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden">
            {/* Visual Mockup Area */}
            <div className="relative h-72 mb-8 flex items-center justify-center">
              {/* Mini Pricing Card Mockup */}
              <div className="relative w-56 bg-background rounded-2xl border-2 border-border p-6 shadow-2xl">
                {/* Smiley decoration */}
                <div className="absolute -top-3 -right-3 size-12 bg-primary rounded-full flex items-center justify-center text-2xl shadow-lg">
                  😊
                </div>

                {/* Price */}
                <div className="mb-4">
                  <div className="text-4xl font-black text-foreground">
                    $4,995<span className="text-base font-semibold text-muted-foreground">/mo</span>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-2 mb-4">
                  <div className="text-xs font-medium text-foreground">✓ One request at a time</div>
                  <div className="text-xs font-medium text-foreground">✓ Avg. 48 hour delivery</div>
                  <div className="text-xs font-medium text-foreground">✓ Unlimited brands</div>
                </div>

                {/* Mini CTA */}
                <div className="w-full bg-foreground text-background text-center py-2 rounded-lg text-xs font-bold">
                  Join today
                </div>
              </div>
            </div>

            {/* Text Content */}
            <h3 className="text-2xl md:text-3xl font-bold mb-3 text-center">
              Subscribe
            </h3>
            <p className="text-base text-muted-foreground leading-snug text-center">
              Subscribe to a plan & request RevOps work
            </p>
          </div>

          {/* Card 2: Request */}
          <div className="relative rounded-3xl border bg-gradient-to-br from-blue-100 via-blue-50 to-transparent p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden">
            {/* Visual Mockup Area */}
            <div className="relative h-72 mb-8 flex flex-col items-center justify-center">
              {/* Large Smiley */}
              <div className="text-8xl mb-6 filter drop-shadow-lg">
                😊
              </div>

              {/* Service Tags */}
              <div className="flex flex-wrap gap-2 justify-center max-w-xs">
                <span className="px-3 py-1 rounded-full bg-background/90 backdrop-blur-sm text-xs font-semibold text-foreground shadow-sm border border-border">
                  Salesforce
                </span>
                <span className="px-3 py-1 rounded-full bg-background/90 backdrop-blur-sm text-xs font-semibold text-foreground shadow-sm border border-border">
                  HubSpot
                </span>
                <span className="px-3 py-1 rounded-full bg-background/90 backdrop-blur-sm text-xs font-semibold text-foreground shadow-sm border border-border">
                  Automations
                </span>
                <span className="px-3 py-1 rounded-full bg-background/90 backdrop-blur-sm text-xs font-semibold text-foreground shadow-sm border border-border">
                  Integrations
                </span>
                <span className="px-3 py-1 rounded-full bg-background/90 backdrop-blur-sm text-xs font-semibold text-foreground shadow-sm border border-border">
                  Reporting
                </span>
                <span className="px-3 py-1 rounded-full bg-background/90 backdrop-blur-sm text-xs font-semibold text-foreground shadow-sm border border-border">
                  Workflows
                </span>
              </div>
            </div>

            {/* Text Content */}
            <h3 className="text-2xl md:text-3xl font-bold mb-3 text-center">
              Request
            </h3>
            <p className="text-base text-muted-foreground leading-snug text-center">
              Request CRM setup, automations, integrations, reporting
            </p>
          </div>

          {/* Card 3: Deliver */}
          <div className="relative rounded-3xl border bg-gradient-to-br from-orange-100 via-orange-50 to-transparent p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden">
            {/* Visual Mockup Area */}
            <div className="relative h-72 mb-8 flex items-center justify-center">
              {/* Dashboard Mockup */}
              <div className="w-52 h-64 bg-background rounded-2xl border-2 border-border p-5 shadow-2xl">
                {/* Mock Chart Bars */}
                <div className="flex items-end justify-between h-32 mb-4 gap-2">
                  <div className="flex-1 bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-md" style="height: 60%"></div>
                  <div className="flex-1 bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-md" style="height: 85%"></div>
                  <div className="flex-1 bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-md" style="height: 45%"></div>
                  <div className="flex-1 bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-md" style="height: 100%"></div>
                </div>

                {/* Mock Metrics */}
                <div className="space-y-2">
                  <div className="h-10 bg-gradient-to-r from-green-500 to-green-400 rounded-lg"></div>
                  <div className="h-8 bg-gradient-to-r from-purple-500 to-purple-400 rounded-lg"></div>
                </div>

                {/* Mock Badge */}
                <div className="mt-4 text-center">
                  <div className="inline-block px-3 py-1 bg-primary rounded-full text-xs font-bold text-primary-foreground">
                    ✓ Complete
                  </div>
                </div>
              </div>
            </div>

            {/* Text Content */}
            <h3 className="text-2xl md:text-3xl font-bold mb-3 text-center">
              Deliver
            </h3>
            <p className="text-base text-muted-foreground leading-snug text-center">
              Receive your implementation within days
            </p>
          </div>
        </div>

        {/* Animated Services Showcase */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-lg text-muted-foreground mb-4">Request whatever you'd like, from</p>
          </div>

          {/* Rotating Services Display */}
          <div className="relative h-24 flex items-center justify-center overflow-hidden">
            <div className="flex flex-wrap gap-3 items-center justify-center">
              {services.map((service, index) => (
                <span
                  key={service}
                  className={`inline-block px-4 py-2 rounded-full text-sm md:text-base font-medium transition-all duration-500 ${
                    index === currentService
                      ? 'bg-primary text-primary-foreground scale-110 shadow-lg'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {service}
                </span>
              ))}
            </div>
          </div>

          {/* Scrolling Logo Marquee */}
          <div className="relative mt-16 overflow-hidden">
            {/* Gradient fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-muted/30 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-muted/30 to-transparent z-10 pointer-events-none"></div>

            {/* Marquee container with animation */}
            <div className="flex animate-scroll-left">
              {/* First set of logos */}
              <div className="flex gap-12 md:gap-16 items-center px-8 flex-shrink-0">
                <img src="/logos/salesforce.svg" alt="Salesforce" className="h-9 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105" style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.08))'}} />
                <img src="/logos/hubspot.svg" alt="HubSpot" className="h-9 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105" style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.08))'}} />
                <img src="/logos/clay.svg" alt="Clay" className="h-9 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105" style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.08))'}} />
                <img src="/logos/lovable.svg" alt="Lovable" className="h-9 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105" style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.08))'}} />
                <img src="/logos/n8n.svg" alt="n8n" className="h-9 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105" style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.08))'}} />
                <img src="/logos/supabase.svg" alt="Supabase" className="h-9 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105" style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.08))'}} />
                <img src="/logos/postgresql.svg" alt="PostgreSQL" className="h-9 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105" style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.08))'}} />
                <img src="/logos/make.svg" alt="Make" className="h-9 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105" style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.08))'}} />
                <img src="/logos/zapier.svg" alt="Zapier" className="h-9 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105" style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.08))'}} />
                <img src="/logos/airtable.svg" alt="Airtable" className="h-9 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105" style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.08))'}} />
              </div>

              {/* Duplicate set for seamless loop */}
              <div className="flex gap-12 md:gap-16 items-center px-8 flex-shrink-0" aria-hidden="true">
                <img src="/logos/salesforce.svg" alt="" className="h-9 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105" style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.08))'}} />
                <img src="/logos/hubspot.svg" alt="" className="h-9 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105" style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.08))'}} />
                <img src="/logos/clay.svg" alt="" className="h-9 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105" style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.08))'}} />
                <img src="/logos/lovable.svg" alt="" className="h-9 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105" style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.08))'}} />
                <img src="/logos/n8n.svg" alt="" className="h-9 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105" style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.08))'}} />
                <img src="/logos/supabase.svg" alt="" className="h-9 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105" style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.08))'}} />
                <img src="/logos/postgresql.svg" alt="" className="h-9 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105" style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.08))'}} />
                <img src="/logos/make.svg" alt="" className="h-9 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105" style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.08))'}} />
                <img src="/logos/zapier.svg" alt="" className="h-9 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105" style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.08))'}} />
                <img src="/logos/airtable.svg" alt="" className="h-9 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105" style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.08))'}} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
