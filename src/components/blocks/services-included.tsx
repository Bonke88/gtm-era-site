import { h } from 'preact';

const services = [
  "Salesforce setup",
  "HubSpot implementation",
  "Marketing automation",
  "Sales automation",
  "Zapier/Make integrations",
  "Custom reporting dashboards",
  "Data migration",
  "CRM cleanup",
  "Workflow optimization",
  "Lead routing",
  "Revenue operations",
  "Clay workflows",
  "n8n automations",
  "API integrations",
  "Territory management",
  "Pipeline automation",
  "+ more"
];

export const ServicesIncluded = () => {
  return (
    <section className="py-20 lg:py-28 bg-muted/30">
      <div className="container">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Apps, platforms, integrations & more
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground">
              All the things you need under one roof.
            </p>
          </div>

          {/* Animated Tag Cloud */}
          <div className="flex flex-wrap gap-3 justify-center items-center">
            {services.map((service, index) => (
              <div
                key={service}
                className="group px-5 py-3 rounded-full border bg-card text-foreground font-medium text-sm md:text-base shadow-sm hover:shadow-md hover:scale-105 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
                style={{
                  animationDelay: `${index * 0.1}s`
                }}
              >
                {service}
              </div>
            ))}
          </div>

          {/* Bottom accent */}
          <div className="mt-12 text-center">
            <p className="text-muted-foreground text-sm">
              And everything in between
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
