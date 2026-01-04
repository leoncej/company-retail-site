import { motion } from "framer-motion";
import { Crown, Zap, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const ProductRangeSection = () => {
  const products = [
    {
      name: "STANDARD",
      icon: Zap,
      description: "Perfect for professionals starting their digital presence. Clean, effective, and ready to impress.",
      features: [
        "5 Page Portfolio Template",
        "Mobile Responsive",
        "Contact Form Integration",
        "Social Media Links",
        "Basic SEO Setup",
      ],
      color: "navy" as const,
      popular: false,
    },
    {
      name: "PRO",
      icon: Crown,
      description: "For those who demand excellence. Premium designs with advanced features that set you apart.",
      features: [
        "Unlimited Page Layouts",
        "Custom Animations",
        "Blog Integration",
        "Analytics Dashboard",
        "Priority Support",
        "Custom Domain Setup",
      ],
      color: "coral" as const,
      popular: true,
    },
  ];

  return (
    <section id="products" className="section-padding bg-secondary/50">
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
            Our Product Ranges
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Choose Your <span className="text-gradient-coral">Level</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Whether you're just getting started or ready to go all-in, we have the perfect
            portfolio solution for you.
          </p>
        </motion.div>

        {/* Product cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-2xl p-8 bg-card border ${
                product.popular ? "border-coral shadow-glow" : "border-border shadow-soft"
              }`}
            >
              {product.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-coral text-primary-foreground text-xs font-semibold uppercase tracking-wider">
                  Most Popular
                </div>
              )}

              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                product.color === "coral" ? "bg-coral-light" : "bg-navy-light"
              }`}>
                <product.icon className={`w-7 h-7 ${
                  product.color === "coral" ? "text-coral" : "text-navy"
                }`} />
              </div>

              <h3 className="text-2xl font-bold text-foreground mb-2">{product.name}</h3>
              <p className="text-muted-foreground mb-6">{product.description}</p>

              <ul className="space-y-3 mb-8">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                      product.color === "coral" ? "bg-coral-light" : "bg-navy-light"
                    }`}>
                      <Check className={`w-3 h-3 ${
                        product.color === "coral" ? "text-coral" : "text-navy"
                      }`} />
                    </div>
                    <span className="text-sm text-secondary-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={product.color === "coral" ? "coral" : "navy"}
                size="lg"
                className="w-full"
              >
                Explore {product.name}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductRangeSection;
