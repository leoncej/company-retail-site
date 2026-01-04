import { motion } from "framer-motion";
import flagshipMockup from "@/assets/flagship-mockup.png";

const WhatWeDoSection = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-width">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <span className="inline-block text-coral font-medium text-sm uppercase tracking-wider mb-4">
              What We Create
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Personal websites that{" "}
              <span className="text-gradient-coral">get you noticed</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              We craft bespoke CV portfolio websites that transform your professional
              story into an immersive digital experience. Each design is meticulously
              created to highlight your unique strengths, making recruiters and clients
              stop scrolling and start engaging.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From elegant minimalist layouts to bold creative showcases, our collection
              features ready-to-deploy templates designed for professionals who refuse
              to blend in.
            </p>

            {/* Feature highlights */}
            <div className="flex flex-wrap gap-4 mt-8">
              {["Responsive Design", "SEO Optimized", "Fast Loading", "Easy Setup"].map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary"
                >
                  <div className="w-2 h-2 rounded-full bg-coral" />
                  <span className="text-sm font-medium text-secondary-foreground">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative">
              {/* Background glow */}
              <div className="absolute inset-0 bg-coral/10 rounded-3xl blur-2xl transform scale-95" />

              {/* Image container */}
              <div className="relative rounded-2xl overflow-hidden shadow-card bg-secondary p-4">
                <img
                  src={flagshipMockup}
                  alt="Flagship CV website design displayed across multiple devices"
                  className="w-full h-auto rounded-xl"
                />
              </div>

              {/* Floating accent */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -right-4 w-20 h-20 rounded-2xl bg-gradient-coral shadow-glow"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeDoSection;
