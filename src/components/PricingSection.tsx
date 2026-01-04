import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";

const PricingSection = () => {
  const plans = [
    {
      name: "Starter",
      price: "49",
      description: "Perfect for individuals looking to establish their online presence.",
      features: [
        "Single Page Portfolio",
        "Mobile Responsive Design",
        "Contact Form",
        "3 Color Schemes",
        "1 Month Support",
      ],
      variant: "outline-navy" as const,
    },
    {
      name: "Professional",
      price: "99",
      description: "For professionals who want to stand out with premium features.",
      features: [
        "Multi-Page Portfolio",
        "Custom Animations",
        "Blog Section",
        "SEO Optimization",
        "Analytics Integration",
        "6 Months Support",
      ],
      variant: "coral" as const,
      popular: true,
    },
    {
      name: "Enterprise",
      price: "199",
      description: "Full-featured solution for agencies and serious professionals.",
      features: [
        "Unlimited Pages",
        "Custom Development",
        "Priority Support",
        "White-label Options",
        "Training Session",
        "1 Year Support",
      ],
      variant: "navy" as const,
    },
  ];

  return (
    <section id="pricing" className="section-padding bg-gradient-subtle">
      <div className="container-width">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-coral font-medium text-sm uppercase tracking-wider mb-4">
            Pricing
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Invest in Your <span className="text-gradient-coral">Future</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Transparent pricing with no hidden fees. Choose the plan that fits your ambitions.
          </p>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-2xl p-6 lg:p-8 bg-card ${
                plan.popular
                  ? "border-2 border-coral shadow-glow scale-105"
                  : "border border-border shadow-soft"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-coral text-primary-foreground text-xs font-semibold uppercase tracking-wider">
                  Best Value
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1 mb-2">
                  <span className="text-3xl font-bold text-foreground">$</span>
                  <span className="text-5xl font-bold text-foreground">{plan.price}</span>
                </div>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-coral-light flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-coral" />
                    </div>
                    <span className="text-sm text-secondary-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.variant}
                size="lg"
                className="w-full"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-6 mt-12 text-sm text-muted-foreground"
        >
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-coral" />
            <span>30-day money-back guarantee</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-coral" />
            <span>Secure payment via Stripe</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-coral" />
            <span>Instant download access</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;
