import { useState } from "react";
import { motion } from "framer-motion";
import { Zap, TrendingUp, Sparkles, Award, Star, Check, X } from "lucide-react";
import CeyoLogo from "../CeyoLogo";
import gatherUpLogo from "@/assets/gatherup-logo.png";

const pricingPlans = [
  {
    name: "Launch",
    subtitle: "Get started",
    weeklyPrice: 7,
    dailyPrice: 28,
    icon: Zap,
    iconBg: "bg-muted",
    iconColor: "text-muted-foreground",
    popular: false,
    features: [
      { text: "30 prompts tracked", included: true },
      { text: "2 LLMs", included: true },
      { text: "10 actions", included: true },
      { text: "30 days retention", included: true },
      { text: "No competitors", included: false },
      { text: "No site audits", included: false },
    ],
  },
  {
    name: "Scale",
    subtitle: "Grow faster",
    weeklyPrice: 12,
    dailyPrice: 48,
    icon: TrendingUp,
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    popular: false,
    features: [
      { text: "45 prompts tracked", included: true },
      { text: "3 LLMs", included: true },
      { text: "10 competitors", included: true },
      { text: "15 actions", included: true },
      { text: "Industry Ranking", included: true },
      { text: "60 days retention", included: true },
    ],
  },
  {
    name: "Surge",
    subtitle: "Full power",
    weeklyPrice: 18,
    dailyPrice: 72,
    icon: Sparkles,
    iconBg: "bg-white/20",
    iconColor: "text-white",
    popular: true,
    features: [
      { text: "70 prompts tracked", included: true },
      { text: "4 LLMs + Add-ons", included: true },
      { text: "20 competitors", included: true },
      { text: "30 actions", included: true },
      { text: "Site audits (100 pages)", included: true },
      { text: "Ceyo AI Chat (Basic)", included: true },
      { text: "Scheduled reports", included: true },
    ],
  },
  {
    name: "Elite",
    subtitle: "Premium features",
    weeklyPrice: 29,
    dailyPrice: 116,
    icon: Award,
    iconBg: "bg-accent/10",
    iconColor: "text-accent",
    popular: false,
    features: [
      { text: "100 prompts tracked", included: true },
      { text: "5 LLMs + Add-ons", included: true },
      { text: "50 competitors", included: true },
      { text: "50 actions", included: true },
      { text: "Ceyo AI Chat (Advanced)", included: true },
      { text: "Custom integrations", included: true },
    ],
  },
  {
    name: "Ultimate",
    subtitle: "Everything included",
    weeklyPrice: 49,
    dailyPrice: 196,
    icon: Star,
    iconBg: "bg-gradient-to-br from-amber-400 to-orange-500",
    iconColor: "text-white",
    popular: false,
    features: [
      { text: "150 prompts tracked", included: true },
      { text: "6 LLMs + Add-ons", included: true },
      { text: "100 competitors", included: true },
      { text: "100 actions", included: true },
      { text: "Site audits (1000 pages)", included: true },
      { text: "Custom integrations", included: true },
    ],
  },
];

const PricingSlide = () => {
  const [isDaily, setIsDaily] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="px-8 py-6 border-b border-border bg-card">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <CeyoLogo className="w-24 h-8 text-foreground" />
          <img src={gatherUpLogo} alt="GatherUp" className="h-8" />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-8 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold text-foreground mb-4">Distributor Pricing</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Per-brand pricing for partners and distributors. Scale your AI visibility offering with flexible packages.
            </p>
          </motion.div>

          {/* Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex justify-center items-center mb-12"
          >
            <span className={`text-lg font-semibold mr-4 transition-colors ${!isDaily ? "text-primary" : "text-muted-foreground"}`}>
              Weekly
            </span>
            <button
              onClick={() => setIsDaily(!isDaily)}
              className="relative w-16 h-8 bg-primary rounded-full focus:outline-none focus:ring-4 focus:ring-primary/20"
            >
              <div 
                className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-300 ${
                  isDaily ? "translate-x-9" : "translate-x-1"
                }`}
              />
            </button>
            <span className={`text-lg font-medium ml-4 transition-colors ${isDaily ? "text-primary" : "text-muted-foreground"}`}>
              Daily <span className="text-sm">(4x)</span>
            </span>
          </motion.div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className={`relative rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 ${
                  plan.popular
                    ? "bg-gradient-to-b from-primary to-primary/90 text-primary-foreground shadow-xl lg:scale-105"
                    : "bg-card shadow-lg border border-border hover:shadow-xl"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-amber-400 text-amber-900 text-xs font-bold px-3 py-1 rounded-full">
                      POPULAR
                    </span>
                  </div>
                )}

                <div className="text-center">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 ${plan.iconBg}`}>
                    <plan.icon className={`w-6 h-6 ${plan.iconColor}`} />
                  </div>
                  <h3 className={`text-xl font-bold mb-1 ${plan.popular ? "text-white" : "text-foreground"}`}>
                    {plan.name}
                  </h3>
                  <p className={`text-sm mb-4 ${plan.popular ? "text-white/70" : "text-muted-foreground"}`}>
                    {plan.subtitle}
                  </p>
                  <div className="mb-6">
                    <span className={`text-4xl font-bold transition-all ${plan.popular ? "text-white" : "text-foreground"}`}>
                      €{isDaily ? plan.dailyPrice : plan.weeklyPrice}
                    </span>
                    <span className={`${plan.popular ? "text-white/70" : "text-muted-foreground"}`}>
                      /brand/mo
                    </span>
                  </div>
                </div>

                <ul className="space-y-3 text-sm">
                  {plan.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className={`flex items-center ${
                        !feature.included
                          ? plan.popular
                            ? "text-white/40"
                            : "text-muted-foreground/50"
                          : plan.popular
                          ? "text-white"
                          : "text-foreground"
                      }`}
                    >
                      {feature.included ? (
                        <Check className={`w-5 h-5 mr-2 flex-shrink-0 ${plan.popular ? "text-amber-400" : "text-primary"}`} />
                      ) : (
                        <X className="w-5 h-5 mr-2 flex-shrink-0" />
                      )}
                      <span>{feature.text}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Footer Note */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-center text-sm text-muted-foreground"
          >
            All plans include white-label dashboard access • Volume discounts available
          </motion.p>
        </div>
      </main>
    </div>
  );
};

export default PricingSlide;
