import { useState } from 'react';
import { Sparkles, X, Send, Lightbulb, TrendingUp, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import { motion, AnimatePresence } from 'motion/react';

interface AIAssistantProps {
  businessCaseCount: number;
}

export function AIAssistant({ businessCaseCount }: AIAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  const insights = [
    {
      icon: TrendingUp,
      color: 'text-green-600',
      bg: 'bg-green-50',
      title: 'High ROI Opportunity',
      description: '3 cases have ROI > 200%. Consider prioritizing these.',
    },
    {
      icon: AlertTriangle,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      title: 'Risk Alert',
      description: '2 cases marked High risk need stakeholder review.',
    },
    {
      icon: CheckCircle2,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      title: 'Ready for Approval',
      description: '5 cases complete all requirements and ready to proceed.',
    },
  ];

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-gradient-to-br from-[#742774] to-purple-600 text-white shadow-lg hover:shadow-xl transition-all hover:scale-105 flex items-center justify-center z-50"
      >
        <Sparkles className="h-6 w-6" />
      </button>

      {/* AI Assistant Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#742774] to-purple-600 p-4 text-white">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm">AI Assistant</div>
                    <div className="text-xs opacity-90">Powered by AlignX™</div>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="h-8 w-8 rounded-lg hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 max-h-96 overflow-y-auto">
              <div className="mb-4">
                <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-purple-50 text-purple-700 text-xs mb-3">
                  <Lightbulb className="h-3 w-3" />
                  Smart Insights
                </div>
                
                <div className="space-y-2">
                  {insights.map((insight, index) => {
                    const Icon = insight.icon;
                    return (
                      <div
                        key={index}
                        className="p-3 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <div className={`h-8 w-8 rounded-lg ${insight.bg} flex items-center justify-center flex-shrink-0`}>
                            <Icon className={`h-4 w-4 ${insight.color}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm text-slate-900 mb-0.5">
                              {insight.title}
                            </div>
                            <div className="text-xs text-slate-600">
                              {insight.description}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200">
                <p className="text-xs text-slate-500 mb-3">Ask me anything about your business cases:</p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Type your question..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#742774]/20 focus:border-[#742774]"
                  />
                  <button
                    className="h-9 w-9 rounded-lg bg-[#742774] text-white hover:bg-[#5a1d5a] transition-colors flex items-center justify-center"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
