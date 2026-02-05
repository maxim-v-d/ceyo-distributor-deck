import { motion } from "framer-motion";
import { Server, Globe, MapPin, TrendingUp } from "lucide-react";
import CeyoLogo from "../CeyoLogo";
import geoDashboardMockup from "@/assets/geo-dashboard-mockup.png";

const geoFeatures = [
  {
    icon: Server,
    title: "Infrastructure-level insight",
    description: "We capture real user-style LLM responses (not API abstractions)",
  },
  {
    icon: Globe,
    title: "Prompt-level country IP selection",
    description: "Choose the country per prompt to reflect how real users experience AI answers",
  },
  {
    icon: MapPin,
    title: "Project-level geo focus",
    description: "Set city, region, country, or global scope per project; all AI insights and recommendations adapt automatically",
  },
  {
    icon: TrendingUp,
    title: "Actions that move AI visibility",
    description: "Prioritized actions with continuous tracking of how they change a brand's AI visibility",
  },
];

const GeoIntroSlide = () => {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero" />
      
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-gradient-glow opacity-30" />

      <header className="relative z-10 px-8 py-6">
        <CeyoLogo className="w-24 h-8 text-foreground" />
      </header>

      <div className="flex-1 flex items-center px-8 pb-8 relative z-10">
        <div className="max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-2 mb-3"
          >
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">GEO Intelligence</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-3xl md:text-4xl font-bold text-foreground mb-3 tracking-tight"
          >
            Where <span className="text-primary">Ceyo</span> Comes In – GEO
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base text-muted-foreground mb-6 max-w-3xl"
          >
            We track businesses' visibility in ChatGPT, Gemini, Perplexity & more, in order to close the gaps so businesses become the answer in AI search.
          </motion.p>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch">
            {/* Dashboard Mockup Image - Left */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 }}
              className="flex lg:col-span-3"
            >
              <div className="rounded-xl overflow-hidden border border-border shadow-lg bg-white">
                <img 
                  src={geoDashboardMockup}
                  alt="Ceyo AI Visibility Dashboard"
                  className="w-full h-auto"
                />
              </div>
            </motion.div>

            {/* Features List - Right */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col justify-between lg:col-span-2"
            >
              {geoFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 + index * 0.05 }}
                  className="flex items-stretch gap-4 group"
                >
                  <div className="flex-shrink-0 relative w-16">
                    <span className="text-5xl font-bold text-primary/15 group-hover:text-primary/25 transition-colors">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <feature.icon className="w-5 h-5 text-primary absolute bottom-1 right-1" />
                  </div>
                  <div className="border-l-2 border-primary/20 pl-4 group-hover:border-primary/40 transition-colors flex flex-col justify-center">
                    <h4 className="font-semibold text-foreground text-base mb-1">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeoIntroSlide;
