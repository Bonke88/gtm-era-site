import { h } from 'preact';
import { Check, Smile } from 'lucide-preact';

const features = [
  "One project at a time",
  "Avg. 5-7 day delivery",
  "Unlimited revisions",
  "Salesforce + HubSpot included",
  "Up to 2 team members",
  "Pause or cancel anytime"
];

export const Pricing = () => {
  return (
    <section id="pricing" className="py-20 lg:py-28">
      <div className="container">
        <div className="text-center mb-16">
          <p className="text-sm md:text-base text-muted-foreground mb-4 uppercase tracking-wider font-medium">
            Pricing
          </p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            One subscription,
            <br />
            endless possibilities
          </h2>
        </div>

        {/* Pricing Card */}
        <div className="max-w-xl mx-auto">
          <div className="rounded-3xl border-2 border-primary/20 bg-card p-8 md:p-10 shadow-2xl relative overflow-hidden">
            {/* Background accent */}
            <div className="absolute -top-20 -right-20 size-40 rounded-full bg-primary/5 blur-3xl"></div>
            <div className="absolute -bottom-20 -left-20 size-40 rounded-full bg-primary/5 blur-3xl"></div>

            <div className="relative">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 mb-6">
                <Smile className="size-4 text-primary" />
                <span className="text-sm font-medium text-primary-foreground">Monthly Club</span>
              </div>

              {/* Tag */}
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-4 font-medium">
                Pause or cancel anytime
              </p>

              {/* Price */}
              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-5xl md:text-6xl font-extrabold tracking-tight">
                  $4,995
                </span>
                <span className="text-xl text-muted-foreground">/month</span>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="shrink-0 inline-flex items-center justify-center size-6 rounded-full bg-primary/10 mt-0.5">
                      <Check className="size-4 text-primary" />
                    </div>
                    <span className="text-foreground text-base md:text-lg">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href="#book"
                className="w-full inline-flex items-center justify-center gap-3 rounded-xl text-lg font-semibold transition-all bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 h-14 px-8 py-4 shadow-lg hover:shadow-xl"
              >
                <Smile className="size-6" />
                Get started today
              </a>

              {/* Bottom note */}
              <p className="text-center text-sm text-muted-foreground mt-6">
                Book a call to discuss your needs
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
