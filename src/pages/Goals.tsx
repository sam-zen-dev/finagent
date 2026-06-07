import { Calendar, Target, Flag, ArrowRight } from 'lucide-react'

export function Goals() {
  const goalSections = [
    { 
      years: 3, 
      title: "Short-term Goals", 
      subtitle: "3 Year Horizon",
      placeholder: "e.g., Save for a house down payment, pay off student loans...",
      color: "text-[#007AFF]",
      bg: "bg-blue-50 dark:bg-blue-900/10",
      icon: Calendar
    },
    { 
      years: 5, 
      title: "Medium-term Goals", 
      subtitle: "5 Year Horizon",
      placeholder: "e.g., Start a business, travel the world, upgrade car...",
      color: "text-[#32D74B]",
      bg: "bg-emerald-50 dark:bg-emerald-900/10",
      icon: Target
    },
    { 
      years: 10, 
      title: "Long-term Goals", 
      subtitle: "10 Year Horizon",
      placeholder: "e.g., Retirement fund milestone, buy a second property...",
      color: "text-[#5856D6]",
      bg: "bg-indigo-50 dark:bg-indigo-900/10",
      icon: Flag
    }
  ]

  return (
    <div className="space-y-12 py-6">
      <div className="border-b border-gray-200/50 dark:border-white/5 pb-8">
        <h2 className="text-3xl font-bold tracking-tight text-[#1d1d1f] dark:text-white sm:text-4xl">
          Financial Roadmap
        </h2>
        <p className="mt-2 text-[#86868b]">
          Define your vision. We'll help you navigate the path to get there.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {goalSections.map((section) => (
          <div key={section.years} className="apple-card p-8 flex flex-col md:flex-row gap-8">
            <div className="md:w-64 shrink-0 space-y-4">
              <div className={`w-14 h-14 rounded-2xl ${section.bg} flex items-center justify-center ${section.color}`}>
                <section.icon size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold">{section.title}</h3>
                <p className="text-sm font-semibold text-[#86868b] uppercase tracking-widest mt-1">{section.subtitle}</p>
              </div>
            </div>
            
            <div className="flex-1 space-y-6">
              <textarea
                rows={3}
                placeholder={section.placeholder}
                className="apple-input w-full resize-none"
              />
              
              <div className="flex flex-wrap gap-6">
                <div className="flex-1 min-w-[200px] space-y-2">
                  <label className="text-xs font-semibold text-[#86868b] uppercase tracking-widest ml-1">Estimated Cost</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                    <input type="number" placeholder="0.00" className="apple-input w-full pl-8" />
                  </div>
                </div>
                <div className="flex-1 min-w-[200px] space-y-2">
                  <label className="text-xs font-semibold text-[#86868b] uppercase tracking-widest ml-1">Priority Level</label>
                  <select className="apple-input w-full appearance-none">
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="apple-card p-10 flex flex-col md:flex-row justify-between items-center gap-8 bg-gray-50/50 dark:bg-white/5 border-dashed">
        <div className="max-w-xl space-y-2 text-center md:text-left">
          <p className="text-lg font-semibold">Ready to analyze your roadmap?</p>
          <p className="text-[#86868b]">
            Once you save your goals, our Financial Pilot will analyze them against your profile to provide custom guidance and probability of success.
          </p>
        </div>
        <button className="apple-button apple-button-primary px-10 py-4 text-lg shadow-xl shadow-blue-500/20 flex items-center gap-2">
          Save Roadmap
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
