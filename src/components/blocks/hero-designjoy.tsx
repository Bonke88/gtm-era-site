import { h } from 'preact';
import { ArrowRight, Phone } from 'lucide-preact';

export const HeroDesignjoy = () => {
  return (
    <section className="pt-24 pb-8 lg:pt-28 lg:pb-12 overflow-hidden">
      <div className="container max-w-[1400px]">
        {/* TWO-COLUMN GRID - Desktop: 50/50 split, Mobile: Stacked */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[600px]">

          {/* ═══════════════════════════════════════════════════════════ */}
          {/* LEFT COLUMN - Text Content */}
          {/* ═══════════════════════════════════════════════════════════ */}
          <div className="text-center lg:text-left max-w-[600px] mx-auto lg:mx-0 lg:pr-10">
            {/* Headline - "everyone" is italic */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] mb-5">
              RevOps subscriptions
              <br />
              for <em className="italic font-black">everyone</em>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Pause or cancel anytime.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-base font-semibold transition-all bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 h-12 px-7 shadow-lg"
              >
                Get started
              </a>
              <a
                href="#book"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-base font-semibold transition-all border-2 border-input bg-background hover:bg-accent hover:border-foreground h-12 px-7"
              >
                <Phone className="size-4" />
                Book a call
              </a>
            </div>
          </div>

          {/* ═══════════════════════════════════════════════════════════ */}
          {/* RIGHT COLUMN - ONE UNIFIED HERO CARD (MORE SQUARE/BOXY) */}
          {/* ═══════════════════════════════════════════════════════════ */}
          <div className="relative max-w-[520px] w-full mx-auto lg:mx-0 lg:ml-auto my-10">

            {/* SINGLE UNIFIED CARD - Wider and shorter for boxier proportions */}
            <div className="relative rounded-3xl border p-10 shadow-2xl overflow-hidden bg-gradient-to-br from-primary/30 via-primary/20 to-primary/10">

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 size-20 rounded-full bg-primary/20 blur-xl pointer-events-none"></div>
              <div className="absolute -bottom-4 -left-4 size-20 rounded-full bg-primary/20 blur-xl pointer-events-none"></div>

              <div className="relative z-10">
                {/* TOP ROW: "Start today" button (left) + Emoji (right) - TIGHTER SPACING */}
                <div className="flex items-start justify-between mb-7">
                  {/* Start Today Button */}
                  <a
                    href="#pricing"
                    className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-5 py-2 shadow-lg hover:scale-105 transition-transform cursor-pointer"
                  >
                    <div className="size-1.5 rounded-full bg-primary animate-pulse"></div>
                    <span className="text-sm font-semibold">Start today</span>
                  </a>

                  {/* Corner Emoji - Subtle, properly positioned */}
                  <div className="text-3xl opacity-40 rotate-12 pr-2 pt-1">
                    😊
                  </div>
                </div>

                {/* MAIN HEADLINE - Slightly smaller for better proportions */}
                <h2 className="text-3xl md:text-4xl lg:text-[2.6rem] font-black tracking-tight leading-[1.1] text-foreground mb-3">
                  Join
                  <br />
                  TechRevOps
                </h2>

                {/* SUBHEADLINE - Tighter spacing */}
                <p className="text-sm md:text-base text-muted-foreground leading-snug mb-6">
                  One subscription for all
                  <br />
                  your RevOps needs.
                </p>

                {/* LARGE PRIMARY CTA - "See pricing" - Slightly shorter */}
                <a
                  href="#pricing"
                  className="w-full inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-base md:text-lg font-bold transition-all bg-background text-foreground hover:bg-background/90 hover:scale-[1.02] h-12 px-6 shadow-xl border-2 border-border mb-5"
                >
                  See pricing
                  <ArrowRight className="size-5" />
                </a>

                {/* BOTTOM CTA - "Book a 15-min intro call" - No extra margin */}
                <a
                  href="#book"
                  className="group flex items-center gap-3 rounded-xl bg-card/50 backdrop-blur-sm border border-border p-4 hover:bg-card hover:shadow-lg transition-all"
                >
                  {/* Emoji Circle - Slightly smaller */}
                  <div className="shrink-0 size-10 rounded-full bg-background/90 flex items-center justify-center text-xl shadow-sm">
                    😊
                  </div>

                  {/* Text Content */}
                  <div className="flex-1 text-left">
                    <p className="text-sm font-semibold text-foreground leading-tight mb-0.5">
                      Book a 15-min intro call
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Schedule now
                    </p>
                  </div>

                  {/* Arrow Circle */}
                  <div className="shrink-0 size-8 rounded-full bg-background flex items-center justify-center shadow-sm">
                    <ArrowRight className="size-4 text-foreground group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </a>
              </div>
            </div>

            {/* Outer Decorative Accent */}
            <div className="absolute -z-10 -inset-2 bg-gradient-to-br from-primary/10 via-transparent to-primary/5 rounded-3xl blur-xl pointer-events-none"></div>
          </div>

        </div>
      </div>
    </section>
  );
};
