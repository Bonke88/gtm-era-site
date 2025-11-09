import { h } from 'preact';

const companies = [
  {
    name: "Chef Robotics",
    domain: "chefrobotics.ai"
  },
  {
    name: "Cognition AI",
    domain: "cognition-labs.com"
  },
  {
    name: "Mem0",
    domain: "mem0.ai"
  },
  {
    name: "CoreStory",
    domain: "corestory.ai"
  },
  {
    name: "World Labs",
    domain: "worldlabs.ai"
  }
];

export const SocialProofLogos = () => {
  return (
    <section className="py-16 lg:py-20">
      <div className="container">
        <div className="max-w-5xl mx-auto">
          {/* Logo Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12 items-center justify-items-center">
            {companies.map((company) => (
              <div key={company.domain} className="flex items-center justify-center group">
                <img
                  src={`https://logo.clearbit.com/${company.domain}`}
                  alt={`${company.name} logo`}
                  className="h-10 md:h-12 w-auto object-contain grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                  loading="lazy"
                  onError="this.onerror=null; this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%2240%22%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 fill=%22%23666%22 font-family=%22sans-serif%22 font-size=%2214%22%3E{company.name}%3C/text%3E%3C/svg%3E';"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
