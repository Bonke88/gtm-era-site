import { h } from 'preact';
import { Phone, Mail, ArrowRight } from 'lucide-preact';

export const FinalCTA = () => {
  return (
    <section id="book" className="py-20 lg:py-28">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Main CTA Card */}
          <div className="relative rounded-3xl border-2 bg-card p-8 md:p-12 shadow-2xl mb-8 overflow-hidden">
            {/* Background accents */}
            <div className="absolute -top-20 -right-20 size-40 rounded-full bg-primary/10 blur-3xl"></div>
            <div className="absolute -bottom-20 -left-20 size-40 rounded-full bg-primary/10 blur-3xl"></div>

            <div className="relative text-center">
              <div className="inline-flex items-center justify-center size-20 md:size-24 rounded-2xl bg-primary/10 mb-6 mx-auto">
                <Phone className="size-10 md:size-12 text-primary" />
              </div>

              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
                Book a 15-min intro call
              </h2>

              <p className="text-lg md:text-xl text-muted-foreground mb-8">
                Let's discuss your RevOps needs and see if we're a good fit
              </p>

              <a
                href="https://cal.com/techrevops"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-xl text-lg font-semibold transition-all bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 h-14 px-8 py-4 shadow-lg hover:shadow-xl"
              >
                Schedule now
                <ArrowRight className="size-6" />
              </a>
            </div>
          </div>

          {/* Email Alternative */}
          <div className="text-center">
            <a
              href="mailto:hello@techrevops.co"
              className="group inline-flex items-center gap-3 rounded-2xl border bg-card p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="inline-flex items-center justify-center size-12 rounded-xl bg-primary/10">
                <Mail className="size-6 text-primary" />
              </div>
              <div className="text-left">
                <p className="text-sm text-muted-foreground mb-1">Prefer to email?</p>
                <p className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  hello@techrevops.co
                </p>
              </div>
              <ArrowRight className="size-5 text-muted-foreground group-hover:translate-x-1 transition-transform ml-auto" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
