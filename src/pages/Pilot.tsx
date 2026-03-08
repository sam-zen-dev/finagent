import { useState } from 'react'
import { BrainCircuit, Send, ArrowRight, MessageCircleQuestion, Database } from 'lucide-react'

export function Pilot() {
  const [messages, setMessages] = useState([
    {
      role: 'agent',
      content: "Hello! I'm your Financial Pilot. I've looked at your profile and goals. To help you with your next decision, I have a few questions. Are you considering a specific major purchase or investment right now?",
      options: ["Buying a Home", "Investing in Stocks", "Starting a Business", "Other"]
    }
  ])

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)] space-y-6">
      <div className="flex items-center gap-3 border-b border-gray-200 dark:border-gray-700 pb-5">
        <div className="p-2 bg-emerald-100 dark:bg-emerald-900 rounded-lg">
          <BrainCircuit className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Decision Pilot</h2>
          <p className="text-sm text-gray-500">Interactive guidance based on your financial data.</p>
        </div>
      </div>

      <div className="flex-1 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-2xl p-4 ${
                m.role === 'user' 
                ? 'bg-emerald-600 text-white rounded-tr-none' 
                : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-tl-none'
              }`}>
                <p className="text-sm leading-relaxed">{m.content}</p>
                
                {m.options && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {m.options.map((opt) => (
                      <button 
                        key={opt}
                        className="px-3 py-1.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-full text-xs font-semibold hover:border-emerald-500 transition-colors"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
          <div className="relative">
            <input 
              type="text"
              placeholder="Type your answer or ask a question..."
              className="w-full pl-4 pr-12 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
            <button className="absolute right-2 top-2 p-1.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors">
              <Send size={18} />
            </button>
          </div>
          
          <div className="mt-3 flex items-center justify-between text-[10px] text-gray-500 font-medium">
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1">
                <Database size={10} />
                Open Data Access: <span className="text-emerald-500">Connected</span>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button className="hover:text-emerald-500 flex items-center gap-1 transition-colors">
                <MessageCircleQuestion size={10} />
                How this works?
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-800/50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
          <p className="text-sm text-blue-800 dark:text-blue-300 font-medium">
            Based on current market trends and your goals, I recommend reviewing your 5-year plan.
          </p>
        </div>
        <button className="text-blue-600 dark:text-blue-400 text-xs font-bold hover:underline flex items-center gap-1">
          View Guidance <ArrowRight size={14} />
        </button>
      </div>
    </div>
  )
}
