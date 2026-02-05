import { motion } from "framer-motion";
import { ArrowRight, FileText, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import CeyoLogo from "../CeyoLogo";

const CTASlide = () => {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero" />
      
      {/* Multiple Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-gradient-glow opacity-40" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gradient-glow opacity-30" />

      <header className="relative z-10 px-8 py-6">
        <CeyoLogo className="w-24 h-8 text-foreground" />
      </header>

      <div className="flex-1 flex items-center justify-center px-8 pb-24 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 tracking-tight leading-[1.1]">
              Integrate Once.
              <br />
              <span className="text-primary">Monetize Immediately.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto"
          >
            Join leading platform partners who are already generating new revenue.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button 
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg"
              asChild
            >
              <a href="https://calendly.com/d/cwn9-y5n-shf/30-min-ceyo-ai-visibility-demo" target="_blank" rel="noopener noreferrer">
                <Calendar className="w-5 h-5 mr-2" />
                Schedule Meeting
              </a>
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-border hover:bg-secondary text-foreground px-8 py-6 text-lg"
              asChild
            >
              <a href="https://www.ceyo.ai/docs" target="_blank" rel="noopener noreferrer">
                <FileText className="w-5 h-5 mr-2" />
                See Our API Docs
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-16 pt-8 border-t border-border"
          >
            <p className="text-sm text-muted-foreground mb-4">Ready to learn more?</p>
            <div className="flex items-center justify-center gap-8 text-muted-foreground">
              <a href="mailto:maxim@ceyo.ai" className="hover:text-primary transition-colors flex items-center gap-1">
                maxim@ceyo.ai
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <motion.div
        className="absolute bottom-16 left-8 opacity-20"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <rect x="10" y="10" width="100" height="100" rx="8" stroke="hsl(var(--primary))" strokeWidth="1" />
          <rect x="30" y="30" width="60" height="60" rx="4" stroke="hsl(var(--primary))" strokeWidth="1" />
        </svg>
      </motion.div>

      <motion.div
        className="absolute bottom-24 right-12 opacity-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
          <circle cx="40" cy="40" r="35" stroke="hsl(var(--primary))" strokeWidth="1" />
          <circle cx="40" cy="40" r="20" stroke="hsl(var(--primary))" strokeWidth="1" />
        </svg>
      </motion.div>
    </div>
  );
};

export default CTASlide;
