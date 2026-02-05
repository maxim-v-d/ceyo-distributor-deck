import { motion } from "framer-motion";
import { Globe, Code, Scale, Shield, Check } from "lucide-react";
import CeyoLogo from "../CeyoLogo";
import gatherUpLogo from "@/assets/gatherup-logo.png";

const pillars = [
  {
    icon: Globe,
    title: "Purpose-Built GEO Intelligence",
    description: "Deep expertise in geographic and compliance data",
  },
  {
    icon: Code,
    title: "API-First Architecture",
    description: "Designed for seamless platform partner integration",
  },
  {
    icon: Scale,
    title: "Built for Scale",
    description: "Enterprise infrastructure that grows with you",
  },
  {
    icon: Shield,
    title: "Compliance-Ready",
    description: "Meeting regulatory requirements out of the box",
  },
];

const WhyCeyoSlide = () => {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero" />
      
      <div className="absolute inset-0 bg-gradient-glow opacity-20" />

      <header className="relative z-10 px-8 py-6 flex items-center justify-between">
        <CeyoLogo className="w-24 h-8 text-foreground" />
        <img src={gatherUpLogo} alt="GatherUp" className="h-8" />
      </header>

      <div className="flex-1 flex items-center px-8 pb-24 relative z-10">
        <div className="max-w-6xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
              Why{" "}
              <span className="text-primary">Ceyo</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Built from the ground up for platform partners who demand reliability, scale, and results.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {pillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="flex items-start gap-5 p-6 rounded-xl bg-gradient-card border border-border"
              >
                <div className="p-3 rounded-lg bg-secondary flex-shrink-0">
                  <pillar.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">
                    {pillar.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-8"
          >
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-ceyo-success" />
              <span className="text-muted-foreground">Trust</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-ceyo-success" />
              <span className="text-muted-foreground">Scale</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-ceyo-success" />
              <span className="text-muted-foreground">Technology</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-ceyo-success" />
              <span className="text-muted-foreground">Partnership</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default WhyCeyoSlide;
