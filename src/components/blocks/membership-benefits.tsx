import { h } from 'preact';
import { Trello, DollarSign, Zap, Star, Expand, Lock } from 'lucide-preact';

const benefits = [
  {
    icon: Trello,
    title: "Project board",
    description: "Manage requests via Notion/Trello",
    gradient: "from-yellow-400 via-orange-500 to-purple-500"
  },
  {
    icon: Lock,
    title: "Fixed monthly rate",
    description: "No surprises, flat fee",
    gradient: "from-blue-500 via-cyan-400 via-purple-500 to-pink-500"
  },
  {
    icon: Zap,
    title: "Fast delivery",
    description: "Implementations in days, not months",
    gradient: "from-orange-400 via-red-500 via-purple-600 to-purple-500"
  },
  {
    icon: Star,
    title: "Senior-level expertise",
    description: "10+ years RevOps experience",
    gradient: "from-pink-500 via-purple-500 to-emerald-500"
  },
  {
    icon: Expand,
    title: "Flexible and scalable",
    description: "Pause or cancel anytime",
    gradient: "from-teal-500 via-blue-500 to-violet-500"
  }
];

export const MembershipBenefits = () => {
  return (
    <section className="pt-20 lg:pt-28 pb-16 lg:pb-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16">
          <p className="text-sm md:text-base text-muted-foreground mb-4 uppercase tracking-wider font-medium">
            Membership benefits
          </p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            It's "you'll never go back"
            <br />
            better
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mt-6 max-w-3xl mx-auto">
            TechRevOps replaces unreliable freelancers and expensive agencies for one flat monthly fee,
            with implementations delivered so fast you won't want to go anywhere else.
          </p>
        </div>

        {/* Benefits Grid - 5 Cards in Single Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-[1400px] mx-auto px-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="group flex flex-col items-start transition-transform duration-300 hover:-translate-y-2"
              >
                {/* Square Visual Area with Gradient */}
                <div className={`w-full aspect-square rounded-3xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:shadow-2xl transition-all duration-300 group-hover:scale-[1.02] relative overflow-hidden`}>
                  {/* White Icon Container */}
                  <div className="size-20 bg-white/95 rounded-2xl flex items-center justify-center shadow-xl">
                    <Icon className="size-10 text-foreground" strokeWidth={2} />
                  </div>
                </div>

                {/* Card Text */}
                <h3 className="text-xl font-bold mb-2 text-foreground">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground leading-snug text-[15px]">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
