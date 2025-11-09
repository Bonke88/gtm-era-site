import { h } from 'preact';

const testimonials = [
  {
    quote: "TechRevOps transformed our revenue operations in weeks. The automation quality is exceptional.",
    company: "Mem0",
    companyLogo: "https://logo.clearbit.com/mem0.ai",
    industry: "AI Infrastructure"
  },
  {
    quote: "Finally, a RevOps partner who actually understands technical implementation. Game changer.",
    company: "Chef Robotics",
    companyLogo: "https://logo.clearbit.com/chefrobotics.ai",
    industry: "Robotics"
  }
];

const awards = [
  {
    logo: "https://logo.clearbit.com/mem0.ai",
    company: "Mem0",
    achievement: "50% faster lead processing",
    badge: "AI Startup"
  },
  {
    logo: "https://logo.clearbit.com/chefrobotics.ai",
    company: "Chef Robotics",
    achievement: "Salesforce implementation in 5 days",
    badge: "Series A"
  }
];

export const Testimonials = () => {
  return (
    <section className="pt-12 pb-20 lg:pt-16 lg:pb-28">
      <div className="container">
        {/* Testimonial Quotes - No Boxes, Elegant Typography */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 max-w-[1200px] mx-auto mb-20 px-8 lg:px-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="flex flex-col gap-5 max-w-[540px]"
            >
              {/* Author Info - NOW AT TOP */}
              <div className="flex items-center gap-4 mb-1">
                <div className="size-12 bg-foreground rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                  <img
                    src={testimonial.companyLogo}
                    alt={`${testimonial.company} logo`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError="this.style.display='none'"
                  />
                </div>
                <div className="flex flex-col gap-0.5">
                  <p className="font-bold text-foreground text-base leading-tight">{testimonial.company}</p>
                  <p className="text-sm text-muted-foreground leading-tight">{testimonial.industry}</p>
                </div>
              </div>

              {/* Quote in Elegant Serif Italic - NOW BELOW */}
              <blockquote className="text-[26px] md:text-[28px] leading-[1.5] text-foreground m-0 text-left" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: "italic", fontWeight: 400 }}>
                "{testimonial.quote}"
              </blockquote>
            </div>
          ))}
        </div>

        {/* Client Logos Social Proof */}
        <div className="border-t border-border pt-12 pb-16 mb-12">
          <div className="flex items-center justify-center gap-12 md:gap-16 lg:gap-20 flex-wrap max-w-5xl mx-auto">
            <img
              src="https://logo.clearbit.com/chefrobotics.ai"
              alt="Chef Robotics"
              className="h-8 md:h-10 w-auto object-contain grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300 hover:scale-105"
              loading="lazy"
              onError="this.onerror=null; this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%2240%22%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 fill=%22%23666%22 font-family=%22sans-serif%22 font-size=%2214%22%3EChef Robotics%3C/text%3E%3C/svg%3E';"
            />
            <img
              src="https://logo.clearbit.com/cognition-labs.com"
              alt="Cognition AI"
              className="h-8 md:h-10 w-auto object-contain grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300 hover:scale-105"
              loading="lazy"
              onError="this.onerror=null; this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%2240%22%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 fill=%22%23666%22 font-family=%22sans-serif%22 font-size=%2214%22%3ECognition AI%3C/text%3E%3C/svg%3E';"
            />
            <img
              src="https://logo.clearbit.com/mem0.ai"
              alt="Mem0"
              className="h-8 md:h-10 w-auto object-contain grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300 hover:scale-105"
              loading="lazy"
              onError="this.onerror=null; this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%2240%22%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 fill=%22%23666%22 font-family=%22sans-serif%22 font-size=%2214%22%3EMem0%3C/text%3E%3C/svg%3E';"
            />
            <img
              src="https://logo.clearbit.com/corestory.ai"
              alt="CoreStory"
              className="h-8 md:h-10 w-auto object-contain grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300 hover:scale-105"
              loading="lazy"
              onError="this.onerror=null; this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%2240%22%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 fill=%22%23666%22 font-family=%22sans-serif%22 font-size=%2214%22%3ECoreStory%3C/text%3E%3C/svg%3E';"
            />
            <img
              src="https://logo.clearbit.com/worldlabs.ai"
              alt="World Labs"
              className="h-8 md:h-10 w-auto object-contain grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300 hover:scale-105"
              loading="lazy"
              onError="this.onerror=null; this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%2240%22%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 fill=%22%23666%22 font-family=%22sans-serif%22 font-size=%2214%22%3EWorld Labs%3C/text%3E%3C/svg%3E';"
            />
          </div>
        </div>

        {/* Services - Two Column Symmetric Layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 max-w-[1400px] mx-auto px-4">

          {/* LEFT COLUMN - Services Card */}
          <div className="flex flex-col gap-12">

            {/* Services Card */}
            <div className="bg-white rounded-[32px] px-12 py-14 relative overflow-hidden" style={{ boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)' }}>

              {/* Decorative circles - clipped by card edges */}
              <div
                className="absolute w-[180px] h-[180px] rounded-full pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)',
                  top: '-60px',
                  left: '-60px',
                  zIndex: 0
                }}
              ></div>
              <div
                className="absolute w-[180px] h-[180px] rounded-full pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                  bottom: '-80px',
                  right: '-80px',
                  zIndex: 0
                }}
              ></div>

              {/* Smiley emoji - floating above card */}
              <div
                className="absolute bg-white rounded-full flex items-center justify-center"
                style={{
                  top: '-28px',
                  right: '48px',
                  width: '80px',
                  height: '80px',
                  fontSize: '56px',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
                  zIndex: 2
                }}
              >
                😊
              </div>

              {/* Service tags grid */}
              <div className="flex flex-wrap gap-[10px] relative" style={{ zIndex: 1 }}>
                <span className="designjoy-tag">Salesforce setup</span>
                <span className="designjoy-tag">HubSpot implementation</span>
                <span className="designjoy-tag">Marketing automation</span>
                <span className="designjoy-tag">Sales automation</span>
                <span className="designjoy-tag">Zapier/Make integrations</span>
                <span className="designjoy-tag">Custom reporting</span>
                <span className="designjoy-tag">Data migration</span>
                <span className="designjoy-tag">CRM cleanup</span>
                <span className="designjoy-tag">Workflow optimization</span>
                <span className="designjoy-tag">Lead routing</span>
                <span className="designjoy-tag">Revenue operations</span>
                <span className="designjoy-tag">Clay workflows</span>
                <span className="designjoy-tag">n8n automations</span>
                <span className="designjoy-tag">API integrations</span>
                <span className="designjoy-tag">Territory management</span>
                <span className="designjoy-tag">Pipeline automation</span>
                <span className="designjoy-tag-more">+ more</span>
              </div>
            </div>

            {/* Bottom Heading */}
            <div className="text-center">
              <h2 className="text-[44px] font-black leading-[1.1] mb-4 tracking-tight text-foreground">
                Apps, platforms, integrations & more
              </h2>
              <p className="text-[19px] leading-[1.5] text-muted-foreground">
                All the things you need under one roof.
              </p>
            </div>

          </div>

          {/* RIGHT COLUMN - Services Card */}
          <div className="flex flex-col gap-12">

            {/* Services Card */}
            <div className="bg-white rounded-[32px] px-12 py-14 relative overflow-hidden" style={{ boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)' }}>

              {/* Decorative circles - clipped by card edges */}
              <div
                className="absolute w-[180px] h-[180px] rounded-full pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)',
                  top: '-60px',
                  left: '-60px',
                  zIndex: 0
                }}
              ></div>
              <div
                className="absolute w-[180px] h-[180px] rounded-full pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                  bottom: '-80px',
                  right: '-80px',
                  zIndex: 0
                }}
              ></div>

              {/* Smiley emoji - floating above card */}
              <div
                className="absolute bg-white rounded-full flex items-center justify-center"
                style={{
                  top: '-28px',
                  right: '48px',
                  width: '80px',
                  height: '80px',
                  fontSize: '56px',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
                  zIndex: 2
                }}
              >
                😊
              </div>

              {/* Service tags grid */}
              <div className="flex flex-wrap gap-[10px] relative" style={{ zIndex: 1 }}>
                <span className="designjoy-tag">Salesforce setup</span>
                <span className="designjoy-tag">HubSpot implementation</span>
                <span className="designjoy-tag">Marketing automation</span>
                <span className="designjoy-tag">Sales automation</span>
                <span className="designjoy-tag">Zapier/Make integrations</span>
                <span className="designjoy-tag">Custom reporting</span>
                <span className="designjoy-tag">Data migration</span>
                <span className="designjoy-tag">CRM cleanup</span>
                <span className="designjoy-tag">Workflow optimization</span>
                <span className="designjoy-tag">Lead routing</span>
                <span className="designjoy-tag">Revenue operations</span>
                <span className="designjoy-tag">Clay workflows</span>
                <span className="designjoy-tag">n8n automations</span>
                <span className="designjoy-tag">API integrations</span>
                <span className="designjoy-tag">Territory management</span>
                <span className="designjoy-tag">Pipeline automation</span>
                <span className="designjoy-tag-more">+ more</span>
              </div>
            </div>

            {/* Bottom Heading */}
            <div className="text-center">
              <h2 className="text-[44px] font-black leading-[1.1] mb-4 tracking-tight text-foreground">
                Apps, platforms, integrations & more
              </h2>
              <p className="text-[19px] leading-[1.5] text-muted-foreground">
                All the things you need under one roof.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
