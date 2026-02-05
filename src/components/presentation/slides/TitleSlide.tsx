import { motion } from "framer-motion";
import { Globe, Zap, ArrowRight } from "lucide-react";
import CeyoLogo from "../CeyoLogo";

const TitleSlide = () => {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-glow opacity-40 animate-pulse-glow" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
                          linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />

      {/* Header */}
      <header className="relative z-10 px-8 py-6">
        <CeyoLogo className="w-24 h-8 text-foreground" />
      </header>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-8 pb-24 relative z-10">
        <div className="max-w-5xl w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border">
              <Globe className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-muted-foreground">Partner Opportunity</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.1] mb-8 tracking-tight"
          >
            The Fastest Way for Platform Partners to{" "}
            <span className="text-primary">Implement & Monetize GEO</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-wrap gap-6 text-xl text-muted-foreground mb-12"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-ceyo-success" />
              <span>Immediate revenue</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-ceyo-success" />
              <span>Immediate Impact</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex items-center gap-2 text-primary font-medium"
          >
            <span>Swipe to explore</span>
            <ArrowRight className="w-5 h-5" />
          </motion.div>
        </div>
      </div>

      {/* Floating Globe Visual */}
      <motion.div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 opacity-20"
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
      >
        <div className="w-full h-full rounded-full border border-primary/30" />
        <div className="absolute inset-8 rounded-full border border-primary/20" />
        <div className="absolute inset-16 rounded-full border border-primary/10" />
        <div className="absolute top-1/2 left-0 right-0 h-px bg-primary/20" />
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-primary/20" />
      </motion.div>
    </div>
  );
};

export default TitleSlide;
