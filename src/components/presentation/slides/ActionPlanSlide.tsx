import { motion } from "framer-motion";
import { FileText, BarChart3, Zap, TrendingUp, LineChart, Check, Circle, ArrowRight } from "lucide-react";
import CeyoLogo from "../CeyoLogo";

const workflowSteps = [
  { icon: FileText, title: "Set Prompts", description: "Define test queries to track your brand", link: "prompt page", active: false },
  { icon: BarChart3, title: "Analyze Results", description: "Compare performance against competitors", link: "competitor page", active: false },
  { icon: Zap, title: "Take Action", description: "Get AI-powered recommendations", link: "actionplan/chat", active: true },
  { icon: TrendingUp, title: "Grow Visibility", description: "Monitor your brand's AI presence", link: "overview", active: false },
  { icon: LineChart, title: "Track Impact", description: "Measure visibility improvements", link: "analytics", active: false },
];

const actionItems = [
  { title: "Optimize homepage content for AI crawlers", description: "Add structured data and clear product descriptions to improve AI understanding", completed: true, impact: ["High"], tags: ["Content"] },
  { title: "Create comprehensive FAQ section", description: "Answer common questions that AI models frequently reference", completed: true, impact: ["High", "Low"], tags: ["Content"] },
  { title: "Build industry authority content", description: "Publish thought leadership articles to increase citations", completed: false, impact: ["Medium", "High"], tags: ["Strategy"] },
  { title: "Monitor competitor AI mentions", description: "Track how competitors appear in AI responses", completed: false, impact: ["Medium", "Low"], tags: ["Analysis"] },
];

const ActionPlanSlide = () => {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero" />
      
      <div className="absolute bottom-1/3 left-1/4 w-[600px] h-[600px] bg-gradient-glow opacity-30" />

      <header className="relative z-10 px-8 py-6">
        <CeyoLogo className="w-24 h-8 text-foreground" />
      </header>

      <div className="flex-1 flex items-center px-8 pb-24 relative z-10">
        <div className="max-w-6xl mx-auto w-full">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight text-center"
          >
            GEO – <span className="text-primary">Full Action Plan</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground mb-8 max-w-4xl mx-auto text-center"
          >
            <span className="font-semibold text-foreground">Ceyo turns AI search data into action.</span>{" "}
            We analyze all prompts, identify topic gaps, and uncover visibility insights. Then translate them into concrete, prioritized action points that maximize your brand's presence in AI answers.
          </motion.p>

          {/* Two Column Layout */}
          <div className="grid lg:grid-cols-2 gap-8 items-stretch">
            {/* Workflow Steps */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col justify-between"
            >
              {workflowSteps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className={`flex items-center gap-4 p-4 rounded-xl border ${
                    step.active 
                      ? "bg-gray-900 border-gray-800" 
                      : "bg-white border-border"
                  }`}
                >
                  <div className={`p-2 rounded-lg ${step.active ? "bg-gray-800" : "bg-gray-100"}`}>
                    <step.icon className={`w-5 h-5 ${step.active ? "text-white" : "text-gray-600"}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className={`font-semibold ${step.active ? "text-white" : "text-gray-900"}`}>
                        {step.title}
                      </h4>
                      {!step.active && <Check className="w-4 h-4 text-ceyo-success" />}
                    </div>
                    <p className={`text-sm ${step.active ? "text-gray-400" : "text-gray-500"}`}>
                      {step.description}
                    </p>
                    <p className={`text-xs mt-1 ${step.active ? "text-gray-500" : "text-gray-400"}`}>
                      → {step.link}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Action Plan Panel */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              style={{ display: 'flex', flexDirection: 'column' }}
              className="bg-white rounded-xl shadow-xl border border-border overflow-hidden"
            >
              {/* Stats Header */}
              <div className="grid grid-cols-3 border-b border-border">
                <div className="p-4 bg-emerald-50">
                  <p className="text-xs text-emerald-600 mb-1">Total Actions</p>
                  <p className="text-2xl font-bold text-gray-900">4</p>
                </div>
                <div className="p-4 bg-amber-50">
                  <p className="text-xs text-amber-600 mb-1">Completed</p>
                  <p className="text-2xl font-bold text-gray-900">2</p>
                </div>
                <div className="p-4 bg-purple-50">
                  <p className="text-xs text-purple-600 mb-1">Progress</p>
                  <p className="text-2xl font-bold text-gray-900">50%</p>
                </div>
              </div>

              {/* Action Items */}
              <div className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Circle className="w-4 h-4 text-primary fill-primary/20" />
                    <span className="font-medium text-gray-900">Action Plan</span>
                  </div>
                  <span className="text-xs text-gray-500">2 of 4 completed</span>
                </div>

                <div className="space-y-3">
                  {actionItems.map((item, index) => (
                    <div 
                      key={index}
                      className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        item.completed ? "bg-ceyo-success border-ceyo-success" : "border-gray-300"
                      }`}>
                        {item.completed && <Check className="w-3 h-3 text-white" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium ${item.completed ? "text-gray-400 line-through" : "text-gray-900"}`}>
                          {item.title}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">{item.description}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs text-gray-400">Impact</span>
                          <span className="w-2 h-2 rounded-full bg-ceyo-success" />
                          {item.impact.map((level, i) => (
                            <span 
                              key={i}
                              className={`text-xs px-2 py-0.5 rounded ${
                                level === "High" ? "bg-red-100 text-red-600" :
                                level === "Medium" ? "bg-amber-100 text-amber-600" :
                                "bg-blue-100 text-blue-600"
                              }`}
                            >
                              {level}
                            </span>
                          ))}
                          {item.tags.map((tag, i) => (
                            <span key={i} className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-600">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Zap className="w-3 h-3" />
                    Updated daily based on your scans
                  </div>
                  <button className="px-3 py-1.5 bg-primary text-primary-foreground text-xs font-medium rounded-lg">
                    View Full Plan
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActionPlanSlide;
