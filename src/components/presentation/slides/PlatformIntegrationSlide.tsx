import { motion } from "framer-motion";
import { BarChart3, MapPin, Sparkles } from "lucide-react";
import CeyoLogo from "../CeyoLogo";
import gatherUpMockup from "@/assets/gatherup-ai-visibility-mockup.png";

const whyFits = [
  {
    icon: BarChart3,
    title: "AI Visibility Dashboard",
    text: "Natural home for AI Visibility — manage how AI represents your brand",
  },
  {
    icon: MapPin,
    title: "Multi-Location Clients",
    text: "Your franchises need local AI visibility per location",
  },
  {
    icon: Sparkles,
    title: "Stay Ahead of the Curve",
    text: "AI search is growing fast — your clients will ask for this",
  },
];

const PlatformIntegrationSlide = () => {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero" />
      
      {/* Glow Effect */}
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-gradient-glow opacity-30" />

      <header className="relative z-10 px-8 py-6">
        <CeyoLogo className="w-24 h-8 text-foreground" />
      </header>

      <div className="flex-1 flex items-center px-8 pb-12 relative z-10">
        <div className="max-w-6xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-2 mb-4"
          >
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Integration</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 tracking-tight"
          >
            Your Platform, <span className="text-primary">Powered by Ceyo</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-base text-muted-foreground mb-6 max-w-3xl"
          >
            AI Visibility analytics embedded directly underneath your Location Dashboard
          </motion.p>

          {/* Two Column Layout: Mockup + Why This Fits */}
          <div className="grid lg:grid-cols-4 gap-6 items-start">
            {/* Mockup Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-3"
            >
              <div className="rounded-xl overflow-hidden border border-border shadow-lg bg-white">
                <img 
                  src={gatherUpMockup}
                  alt="AI Visibility Dashboard Mockup"
                  className="w-full h-auto"
                />
              </div>
              <p className="text-sm text-muted-foreground mt-2 text-center italic">
                AI Visibility integrated into GatherUp platform
              </p>
            </motion.div>

            {/* Why This Fits Section */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="lg:col-span-1 flex flex-col"
            >
              <h3 className="text-lg font-semibold text-foreground mb-4">Why This Fits GatherUp</h3>
              <div className="flex flex-col gap-3">
                {whyFits.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="p-4 rounded-xl bg-gradient-card border border-border"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <item.icon className="w-5 h-5 text-primary" />
                      <h4 className="font-semibold text-foreground text-sm">{item.title}</h4>
                    </div>
                    <p className="text-muted-foreground text-xs">{item.text}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlatformIntegrationSlide;
