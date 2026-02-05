import { motion } from "framer-motion";
import { Zap, Shield, Sparkles, Rocket, Check, ArrowRight } from "lucide-react";
import CeyoLogo from "../CeyoLogo";

const benefits = [
  {
    icon: Zap,
    text: "Limited development & maintenance costs",
  },
  {
    icon: Shield,
    text: "Fully managed security & compliance",
  },
  {
    icon: Sparkles,
    text: "Continuous updates & new features included",
  },
  {
    icon: Rocket,
    text: "Simple integration → immediate go-to-market",
  },
];

const SolutionSlide = () => {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero" />
      
      {/* Glow Effect */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-gradient-glow opacity-30" />

      <header className="relative z-10 px-8 py-6">
        <CeyoLogo className="w-24 h-8 text-foreground" />
      </header>

      <div className="flex-1 flex items-center px-8 pb-24 relative z-10">
        <div className="max-w-6xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-2 mb-6"
          >
            <div className="w-2 h-2 rounded-full bg-ceyo-success" />
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">The Solution</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 tracking-tight"
          >
            One API.{" "}
            <span className="text-primary">Full GEO Intelligence.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-muted-foreground mb-8 max-w-2xl"
          >
            Ceyo handles everything—so you can focus on selling, not building.
          </motion.p>

          {/* Two Column Layout: Video + Benefits */}
          <div className="grid lg:grid-cols-4 gap-6 items-stretch">
            {/* Partner Example Video */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col lg:col-span-3"
            >
              <h3 className="text-lg font-semibold text-foreground mb-3">Partner Example</h3>
              <div className="rounded-xl overflow-hidden border border-border shadow-lg flex-1">
                <video 
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src="https://framerusercontent.com/assets/wtDTech6HhKruvBpCjkJHqDKKU.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              <p className="text-sm text-muted-foreground mt-3">
                Ceyo's GEO intelligence powers <a href="https://poweredbysous.com/spotlight" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">SOUS</a>'s platform—feeding live, actionable data they package and sell directly to their clients.
              </p>
            </motion.div>

            {/* Benefits Grid */}
            <div className="flex flex-col justify-between h-full pt-9 lg:col-span-1">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.text}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="p-4 rounded-xl bg-gradient-card border border-border flex items-center gap-4"
                >
                  <benefit.icon className="w-6 h-6 text-primary flex-shrink-0" />
                  <p className="text-foreground font-medium">{benefit.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SolutionSlide;
