import { motion } from "framer-motion";
import { TrendingUp, Users, DollarSign } from "lucide-react";
import CeyoLogo from "../CeyoLogo";

const RevenueSlide = () => {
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
            <TrendingUp className="w-5 h-5 text-ceyo-success" />
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Revenue Impact</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-foreground mb-16 tracking-tight"
          >
            Unlock New Revenue
            <br />
            <span className="text-primary">From Day One</span>
          </motion.h2>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Usage Models */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              <h3 className="text-xl font-semibold text-muted-foreground mb-6">
                Two ways to deploy Ceyo:
              </h3>
              
              <div className="p-6 rounded-xl bg-gradient-card border border-border">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                    <span className="text-primary font-bold">1</span>
                  </div>
                  <h4 className="text-lg font-semibold text-foreground">White-label Product</h4>
                </div>
                <p className="text-muted-foreground">Fully branded as your own solution</p>
              </div>

              <div className="p-6 rounded-xl bg-gradient-card border border-border">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                    <span className="text-primary font-bold">2</span>
                  </div>
                  <h4 className="text-lg font-semibold text-foreground">Co-branded / Ceyo-branded</h4>
                </div>
                <p className="text-muted-foreground">Powered by Ceyo upsell offering</p>
              </div>
            </motion.div>

            {/* Right - Revenue Calculation */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="relative"
            >
              <div className="p-8 rounded-2xl bg-secondary border border-border relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-glow opacity-50" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="p-2 rounded-lg bg-ceyo-gold/20">
                      <DollarSign className="w-6 h-6 text-ceyo-gold" />
                    </div>
                    <span className="text-lg font-medium text-muted-foreground">Per Customer Value</span>
                  </div>

                  <div className="mb-8">
                    <span className="text-5xl md:text-6xl font-bold text-foreground">$1,800</span>
                    <span className="text-xl text-muted-foreground ml-2">/ year</span>
                  </div>

                  <div className="pt-6 border-t border-border">
                    <div className="flex items-center gap-3 mb-4">
                      <Users className="w-5 h-5 text-primary" />
                      <span className="text-muted-foreground">Scales across your entire customer base</span>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-ceyo-success" />
                        <span className="text-muted-foreground">100 customers = $180K ARR</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RevenueSlide;
