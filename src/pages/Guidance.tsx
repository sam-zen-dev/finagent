import { TrendingUp, AlertTriangle, CheckCircle2, Info, ArrowUpRight, BarChart3 } from 'lucide-react'

export function Guidance() {
  const recommendations = [
    {
      type: 'success',
      title: 'Emergency Fund Status',
      desc: 'Your current savings of $45k cover 6 months of expenses. You are in a strong position for short-term risks.',
      icon: CheckCircle2,
      color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
    },
    {
      type: 'warning',
      title: '10-Year Debt Projection',
      desc: 'Based on your interest rates, paying off the $12k debt now would save you $3.4k over the next 3 years.',
      icon: AlertTriangle,
      color: 'text-amber-500 bg-amber-50 dark:bg-amber-900/20'
    },
    {
      type: 'info',
      title: 'Market Opportunity',
      desc: 'Current open data indicates high-yield savings accounts are peaking. Consider moving idle cash to a 5.1% APY account.',
      icon: Info,
      color: 'text-blue-500 bg-blue-50 dark:bg-blue-900/20'
    }
  ]

  return (
    <div className="space-y-8 py-6">
      <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 pb-5">
        <div>
          <h2 className="text-2xl font-bold leading-7 text-gray-900 dark:text-white sm:truncate sm:text-3xl sm:tracking-tight">
            Financial Intelligence Report
          </h2>
          <p className="mt-1 text-sm leading-6 text-gray-500 dark:text-gray-400">
            Synthesized guidance based on your profile, goals, and market data.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-2 rounded-lg text-sm font-bold">
          Download PDF <ArrowUpRight size={16} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
              <h3 className="font-bold flex items-center gap-2">
                <TrendingUp size={18} className="text-emerald-500" />
                Strategic Recommendations
              </h3>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-gray-500">Live Updates</span>
            </div>
            <div className="divide-y divide-gray-100 dark:divide-gray-700">
              {recommendations.map((rec, i) => (
                <div key={i} className="p-6 flex gap-4">
                  <div className={`p-2 rounded-lg h-fit ${rec.color}`}>
                    <rec.icon size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm mb-1">{rec.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {rec.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-emerald-600 rounded-2xl p-8 text-white">
            <h3 className="text-xl font-bold mb-4">The Verdict</h3>
            <p className="text-emerald-100 leading-relaxed mb-6">
              "Based on your 10-year goal of buying a second property, your current investment trajectory is 84% on track. We recommend increasing your monthly contribution by 12% to hit the target by 2034."
            </p>
            <div className="flex gap-4">
              <div className="bg-white/10 rounded-xl p-4 flex-1">
                <p className="text-[10px] text-emerald-200 uppercase font-bold mb-1">Confidence Score</p>
                <p className="text-2xl font-bold">92%</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4 flex-1">
                <p className="text-[10px] text-emerald-200 uppercase font-bold mb-1">Risk Profile</p>
                <p className="text-2xl font-bold">Moderate</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm p-6">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <BarChart3 size={18} className="text-blue-500" />
              Wealth Projection
            </h3>
            <div className="h-48 bg-gray-50 dark:bg-gray-900 rounded-xl flex items-center justify-center border border-dashed border-gray-300 dark:border-gray-600">
              <p className="text-xs text-gray-500 italic text-center px-8">Wealth chart visualization will appear here once goals are finalized.</p>
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
            <h4 className="font-bold text-sm mb-2">Next Steps</h4>
            <ul className="space-y-3">
              {[
                "Refine 5-year business goal details",
                "Link primary bank account for live tracking",
                "Schedule quarterly pilot review"
              ].map((step, i) => (
                <li key={i} className="text-xs text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-emerald-500" />
                  {step}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
