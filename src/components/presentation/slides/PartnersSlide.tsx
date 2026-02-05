import { motion } from "framer-motion";
import { Award, TrendingUp, Users, Sparkles } from "lucide-react";
import CeyoLogo from "../CeyoLogo";

const useCases = [
  {
    icon: TrendingUp,
    text: "Upsell to existing customers",
  },
  {
    icon: Sparkles,
    text: "Differentiation vs competitors",
  },
  {
    icon: Users,
    text: "New revenue without new headcount",
  },
];

const PartnersSlide = () => {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero" />
      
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
            <Award className="w-5 h-5 text-ceyo-gold" />
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Proven Model</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-foreground mb-16 tracking-tight"
          >
            Trusted by Leading
            <br />
            <span className="text-primary">Distribution Partners</span>
          </motion.h2>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Partner Cards */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-8"
            >
              <h3 className="text-xl font-semibold text-muted-foreground">A Few of Our Partners</h3>
              
              <div className="flex flex-col justify-between h-full gap-6">
                {/* Partners.One Card */}
                <a 
                  href="https://home.partners.one/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block p-6 rounded-xl bg-gradient-card border border-border hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-48 h-12 bg-white rounded-lg flex items-center justify-center p-2">
                      {/* Partners.One Logo Placeholder */}
                      <svg viewBox="0 0 200 40" className="w-full h-full">
                        <g>
                          {/* Hexagon icon */}
                          <g transform="translate(0, 5)">
                            <path d="M15 0 L25 5 L25 15 L15 20 L5 15 L5 5 Z" fill="#F5B800" stroke="#F5B800" strokeWidth="1"/>
                            <path d="M15 5 L22 9 L22 16 L15 20 L8 16 L8 9 Z" fill="none" stroke="#F5B800" strokeWidth="2"/>
                          </g>
                          {/* Text */}
                          <text x="35" y="22" fontFamily="Inter, system-ui, sans-serif" fontWeight="700" fontSize="20" fill="#1a1a1a">
                            partners.one
                          </text>
                        </g>
                      </svg>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-2">
                    <span className="text-foreground font-medium">Partners.One</span> (part of Group.One) - Marketing Platform
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Annual revenue increase with Ceyo's API: <span className="text-ceyo-success font-bold text-lg">$400,000</span>
                  </p>
                </a>

                {/* SOUS Card */}
                <a 
                  href="https://poweredbysous.com/spotlight" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block p-6 rounded-xl bg-gradient-card border border-border hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-24 h-12 bg-[#0a1628] rounded-lg flex items-center justify-center p-2">
                      {/* SOUS Logo */}
                      <span className="text-white font-serif font-bold text-xl tracking-wide">sous</span>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-2">
                    <span className="text-foreground font-medium">Sous</span> - Restaurant Management Platform
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Annual revenue increase with Ceyo's API: <span className="text-ceyo-success font-bold text-lg">$270,000</span>
                  </p>
                </a>
              </div>
            </motion.div>

            {/* How They Use Ceyo */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col h-full"
            >
              <h3 className="text-xl font-semibold text-muted-foreground mb-6">How Partners Use Ceyo</h3>
              
              <div className="flex flex-col justify-between flex-1">
                {useCases.map((useCase, index) => (
                  <motion.div
                    key={useCase.text}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="flex items-center gap-4 p-5 rounded-xl bg-gradient-card border border-border"
                  >
                    <div className="p-3 rounded-lg bg-secondary">
                      <useCase.icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-lg font-medium text-foreground">{useCase.text}</span>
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

export default PartnersSlide;
