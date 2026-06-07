import { useState } from 'react'
import { BrainCircuit, Send, ArrowRight, MessageCircleQuestion, Database } from 'lucide-react'

export function Pilot() {
  const [inputValue, setInputValue] = useState('')
  const [messages, setMessages] = useState<{role: string, content: string, options?: string[]}[]>([
    {
      role: 'agent',
      content: "Hello! I'm your Financial Pilot. I've looked at your profile and goals. To help you with your next decision, I have a few questions. Are you considering a specific major purchase or investment right now?",
      options: ["Buying a Home", "Investing in Stocks", "Starting a Business", "Other"]
    }
  ])

  const handleSend = () => {
    if (!inputValue.trim()) return
    setMessages([...messages, { role: 'user', content: inputValue }])
    setInputValue('')
    
    // Simulate agent response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'agent', 
        content: "That's a great goal! I'll analyze the current market trends and your financial data to provide tailored advice." 
      }])
    }, 1000)
  }

  return (
    <div className="flex flex-col h-[calc(100vh-14rem)] space-y-8">
      <div className="flex items-center gap-4 border-b border-gray-200/50 dark:border-white/5 pb-8">
        <div className="p-3 bg-[#007AFF] rounded-2xl shadow-lg shadow-blue-500/20">
          <BrainCircuit className="w-8 h-8 text-white" />
        </div>
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Decision Pilot</h2>
          <p className="text-[#86868b]">Interactive intelligence based on your unique data.</p>
        </div>
      </div>

      <div className="flex-1 apple-card flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-10 space-y-8">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75%] rounded-3xl p-6 ${
                m.role === 'user' 
                ? 'bg-[#007AFF] text-white rounded-tr-none' 
                : 'bg-[#f5f5f7] dark:bg-white/5 text-[#1d1d1f] dark:text-[#f5f5f7] rounded-tl-none'
              }`}>
                <p className="text-base leading-relaxed">{m.content}</p>
                
                {m.options && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {m.options.map((opt) => (
                      <button 
                        key={opt}
                        onClick={() => setInputValue(opt)}
                        className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200/50 dark:border-white/10 rounded-full text-sm font-semibold hover:border-[#007AFF] transition-all hover:scale-105 active:scale-95 shadow-sm"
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

        <div className="p-6 border-t border-gray-200/50 dark:border-white/5 bg-[#f5f5f7]/50 dark:bg-white/5">
          <div className="relative flex items-center gap-4">
            <input 
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type your answer or ask a question..."
              className="apple-input flex-1 pr-16"
            />
            <button 
              onClick={handleSend}
              className="absolute right-2 p-2 bg-[#007AFF] text-white rounded-xl hover:bg-[#0071e3] transition-colors shadow-lg shadow-blue-500/20"
            >
              <Send size={20} />
            </button>
          </div>
          
          <div className="mt-4 flex items-center justify-between text-[11px] font-semibold uppercase tracking-widest text-[#86868b]">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5">
                <Database size={12} className="text-[#32D74B]" />
                Live Data Feed: <span className="text-[#32D74B]">Active</span>
              </span>
            </div>
            <button className="hover:text-[#007AFF] flex items-center gap-1.5 transition-colors">
              <MessageCircleQuestion size={12} />
              AI Ethics & Privacy
            </button>
          </div>
        </div>
      </div>
      
      <div className="bg-[#007AFF]/10 dark:bg-blue-500/10 p-6 rounded-2xl border border-[#007AFF]/20 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-2.5 h-2.5 rounded-full bg-[#007AFF] animate-pulse"></div>
          <p className="text-sm text-[#007AFF] dark:text-[#007AFF] font-bold">
            Insight: Current S&P 500 performance suggests maintaining your long-term position.
          </p>
        </div>
        <button className="text-[#007AFF] text-xs font-bold hover:underline flex items-center gap-1.5">
          Deep Dive Analysis <ArrowRight size={14} />
        </button>
      </div>
    </div>
  )
}
