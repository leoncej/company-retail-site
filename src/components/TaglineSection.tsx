import { motion } from "framer-motion";

const TaglineSection = () => {
  return (
    <section className="bg-gradient-navy py-16 md:py-24 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-coral/10 rounded-full blur-2xl" />
        <div className="absolute bottom-0 right-1/3 w-48 h-48 bg-primary-foreground/5 rounded-full blur-3xl" />
      </div>

      <div className="container-width px-6 md:px-12 lg:px-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-primary-foreground leading-tight">
            In a world of resumes, be a{" "}
            <span className="text-gradient-coral bg-clip-text" style={{ WebkitTextFillColor: 'transparent', backgroundImage: 'linear-gradient(135deg, hsl(18 100% 60%), hsl(35 100% 55%))' }}>
              portfolio
            </span>
          </h2>
          <p className="mt-6 text-lg md:text-xl text-primary-foreground/70">
            First impressions matter. Make yours unforgettable.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default TaglineSection;
