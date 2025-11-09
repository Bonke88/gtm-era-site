import { h } from 'preact';
import { useState } from 'preact/hooks';
import { ChevronDown } from 'lucide-preact';

const faqs = [
  {
    question: "How fast will I receive implementations?",
    answer: "On average, most requests are completed in just 5-7 days or less. However, more complex integrations can take longer depending on the scope."
  },
  {
    question: "Who will be doing the work?",
    answer: "TechRevOps is run by experienced RevOps professionals with 10+ years of expertise. You'll work directly with senior-level talent through the entirety of your experience."
  },
  {
    question: "Is there a limit to how many requests I can make?",
    answer: "Once subscribed, you're able to add as many RevOps requests to your queue as you'd like, and they will be delivered one by one."
  },
  {
    question: "How does the pause feature work?",
    answer: "We understand you may not have enough work to fill up an entire month. Billing cycles are based on 31 day periods. Let's say you use the service for 21 days, then pause. This means you'll have 10 days of service remaining to be used anytime in the future."
  },
  {
    question: "What if I'm not satisfied?",
    answer: "We'll continue to revise and improve the implementation until you're 100% satisfied. Plus, we offer a 75% refund if you're not happy after the first week."
  },
  {
    question: "What tools do you work with?",
    answer: "We specialize in Salesforce, HubSpot, Clay, n8n, Zapier, Make, and most major CRM and automation platforms. If you have a specific tool in mind, just ask!"
  },
  {
    question: "Are there any refunds?",
    answer: "Due to the high quality nature of the work, there will be no refunds issued past the first week of service. However, if you're not satisfied within the first week, we offer a 75% refund, no questions asked."
  },
  {
    question: "Can I use TechRevOps for just a month?",
    answer: "For sure. Whether you need TechRevOps for a month or a year, the choice is yours. Just feel free to come back when you have additional RevOps needs."
  }
];

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 lg:py-28 bg-muted/30">
      <div className="container">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-center mb-12">
            Frequently asked questions
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="rounded-2xl border bg-card shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left hover:bg-muted/50 transition-colors"
                >
                  <h3 className="text-lg md:text-xl font-semibold text-foreground">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className={`size-5 text-muted-foreground shrink-0 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`transition-all duration-300 ease-in-out ${
                    openIndex === index
                      ? 'max-h-96 opacity-100'
                      : 'max-h-0 opacity-0'
                  } overflow-hidden`}
                >
                  <div className="px-6 pb-6">
                    <p className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
