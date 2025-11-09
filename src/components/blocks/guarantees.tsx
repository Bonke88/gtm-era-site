import { h } from 'preact';
import { PauseCircle, CheckCircle } from 'lucide-preact';

const guarantees = [
  {
    icon: PauseCircle,
    title: "Pause anytime",
    description: "No long-term commitment"
  },
  {
    icon: CheckCircle,
    title: "Try it for a week",
    description: "Not happy? Get 75% back"
  }
];

export const Guarantees = () => {
  return (
    <section className="py-16 lg:py-20">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {guarantees.map((guarantee) => {
            const Icon = guarantee.icon;
            return (
              <div
                key={guarantee.title}
                className="flex items-start gap-4 rounded-2xl border bg-card p-6 shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="shrink-0 inline-flex items-center justify-center size-12 rounded-xl bg-primary/10">
                  <Icon className="size-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">{guarantee.title}</h3>
                  <p className="text-sm text-muted-foreground">{guarantee.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
