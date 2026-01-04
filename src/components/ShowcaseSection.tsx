import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import modelPortfolio from "@/assets/model-portfolio.png";
import athletePortfolio from "@/assets/athlete-portfolio.png";

const ShowcaseSection = () => {
  const showcases = [
    {
      title: "Model Portfolio",
      category: "Creative Industry",
      description: "Elegant layouts designed to showcase visual portfolios, headshots, and booking information with stunning clarity.",
      image: modelPortfolio,
      gradient: "from-coral/20 to-coral/5",
      accent: "coral" as const,
    },
    {
      title: "Athlete Portfolio",
      category: "Sports & Fitness",
      description: "Dynamic designs that highlight achievements, statistics, and sponsorship opportunities with impact and energy.",
      image: athletePortfolio,
      gradient: "from-navy/20 to-navy/5",
      accent: "navy" as const,
    },
  ];

  return (
    <section id="showcase" className="section-padding bg-background">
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
            Industry Showcase
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Designed for <span className="text-gradient-coral">Every Field</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Specialized templates crafted for specific industries, ensuring your portfolio
            speaks the right language to your audience.
          </p>
        </motion.div>

        {/* Showcase grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {showcases.map((showcase, index) => (
            <motion.div
              key={showcase.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group relative rounded-2xl overflow-hidden bg-card border border-border hover-lift cursor-pointer"
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${showcase.gradient} opacity-50`} />

              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={showcase.image}
                  alt={`${showcase.title} design preview`}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />
              </div>

              {/* Content */}
              <div className="relative p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className={`text-xs font-semibold uppercase tracking-wider ${
                      showcase.accent === "coral" ? "text-coral" : "text-navy"
                    }`}>
                      {showcase.category}
                    </span>
                    <h3 className="text-xl font-bold text-foreground mt-1 mb-2">{showcase.title}</h3>
                    <p className="text-sm text-muted-foreground">{showcase.description}</p>
                  </div>

                  <Button
                    variant={showcase.accent === "coral" ? "outline-coral" : "outline-navy"}
                    size="icon"
                    className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShowcaseSection;
