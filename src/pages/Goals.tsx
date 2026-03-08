import { Calendar, Target, Flag } from 'lucide-react'

export function Goals() {
  const goalSections = [
    { 
      years: 3, 
      title: "Short-term Goals (3 Years)", 
      placeholder: "e.g., Save for a house down payment, pay off student loans...",
      color: "border-blue-500",
      icon: Calendar
    },
    { 
      years: 5, 
      title: "Medium-term Goals (5 Years)", 
      placeholder: "e.g., Start a business, travel the world, upgrade car...",
      color: "border-emerald-500",
      icon: Target
    },
    { 
      years: 10, 
      title: "Long-term Goals (10 Years)", 
      placeholder: "e.g., Retirement fund milestone, buy a second property...",
      color: "border-purple-500",
      icon: Flag
    }
  ]

  return (
    <div className="space-y-8 py-6">
      <div className="border-b border-gray-200 dark:border-gray-700 pb-5">
        <h2 className="text-2xl font-bold leading-7 text-gray-900 dark:text-white sm:truncate sm:text-3xl sm:tracking-tight">
          Financial Roadmap
        </h2>
        <p className="mt-1 text-sm leading-6 text-gray-500 dark:text-gray-400">
          Define your vision for the future. We'll help you navigate the path to get there.
        </p>
      </div>

      <div className="space-y-6">
        {goalSections.map((section) => (
          <div key={section.years} className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm border-l-4 ${section.color} border border-gray-200 dark:border-gray-700 p-6`}>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <section.icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </div>
              <h3 className="text-lg font-bold">{section.title}</h3>
            </div>
            
            <div className="space-y-4">
              <textarea
                rows={4}
                placeholder={section.placeholder}
                className="block w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent sm:text-sm"
              />
              
              <div className="flex flex-wrap gap-4">
                <div className="flex-1 min-w-[200px] space-y-1">
                  <label className="text-xs font-semibold text-gray-500 uppercase">Estimated Cost</label>
                  <input type="text" placeholder="$0.00" className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 sm:text-sm" />
                </div>
                <div className="flex-1 min-w-[200px] space-y-1">
                  <label className="text-xs font-semibold text-gray-500 uppercase">Priority</label>
                  <select className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 sm:text-sm">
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

      <div className="flex justify-between items-center bg-gray-50 dark:bg-gray-800/50 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
        <p className="text-sm text-gray-600 dark:text-gray-400 max-w-md">
          Once you save your goals, the Financial Agent will analyze them against your profile to provide custom guidance.
        </p>
        <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-lg font-bold shadow-sm transition-all">
          Save Roadmap
        </button>
      </div>
    </div>
  )
}
