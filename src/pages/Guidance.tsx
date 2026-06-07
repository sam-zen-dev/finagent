import { TrendingUp, AlertTriangle, CheckCircle2, Info, BarChart3, Download } from 'lucide-react'

export function Guidance() {
  const recommendations = [
    {
      type: 'success',
      title: 'Emergency Fund Status',
      desc: 'Your current savings of $45k cover 6 months of expenses. You are in a strong position for short-term risks.',
      icon: CheckCircle2,
      color: 'text-[#32D74B]',
      bg: 'bg-emerald-50 dark:bg-emerald-900/10'
    },
    {
      type: 'warning',
      title: '10-Year Debt Projection',
      desc: 'Based on your interest rates, paying off the $12k debt now would save you $3.4k over the next 3 years.',
      icon: AlertTriangle,
      color: 'text-[#FF9500]',
      bg: 'bg-orange-50 dark:bg-orange-900/10'
    },
    {
      type: 'info',
      title: 'Market Opportunity',
      desc: 'Current open data indicates high-yield savings accounts are peaking. Consider moving idle cash to a 5.1% APY account.',
      icon: Info,
      color: 'text-[#007AFF]',
      bg: 'bg-blue-50 dark:bg-blue-900/10'
    }
  ]

  return (
    <div className="space-y-12 py-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-200/50 dark:border-white/5 pb-8 gap-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-[#1d1d1f] dark:text-white sm:text-4xl">
            Financial Report
          </h2>
          <p className="mt-2 text-[#86868b]">
            Synthesized guidance based on your profile, goals, and market intelligence.
          </p>
        </div>
        <button className="apple-button apple-button-primary flex items-center gap-2 self-start shadow-xl shadow-blue-500/20">
          <Download size={18} />
          Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="apple-card overflow-hidden">
            <div className="p-8 border-b border-gray-100 dark:border-white/5 flex items-center justify-between">
              <h3 className="text-xl font-bold flex items-center gap-3">
                <TrendingUp size={24} className="text-[#32D74B]" />
                Strategic Insights
              </h3>
              <span className="text-[10px] font-bold uppercase tracking-widest bg-[#f5f5f7] dark:bg-white/5 px-3 py-1.5 rounded-full text-[#86868b]">Live Updates</span>
            </div>
            <div className="divide-y divide-gray-100 dark:divide-white/5">
              {recommendations.map((rec, i) => (
                <div key={i} className="p-8 flex gap-6 hover:bg-[#f5f5f7]/50 dark:hover:bg-white/5 transition-colors cursor-default">
                  <div className={`p-4 rounded-2xl h-fit ${rec.bg} ${rec.color}`}>
                    <rec.icon size={24} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-lg">{rec.title}</h4>
                    <p className="text-[#86868b] leading-relaxed">
                      {rec.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="apple-card p-10 bg-gradient-to-br from-[#1d1d1f] to-[#424245] dark:from-[#1c1c1e] dark:to-[#2c2c2e] text-white border-none shadow-2xl">
            <h3 className="text-2xl font-bold mb-6">The Verdict</h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              "Based on your 10-year goal of buying a second property, your current investment trajectory is 84% on track. We recommend increasing your monthly contribution by 12% to hit the target by 2034."
            </p>
            <div className="flex gap-6">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 flex-1 border border-white/10">
                <p className="text-xs text-blue-200 uppercase font-bold tracking-widest mb-2">Confidence Score</p>
                <p className="text-3xl font-bold">92%</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 flex-1 border border-white/10">
                <p className="text-xs text-blue-200 uppercase font-bold tracking-widest mb-2">Risk Profile</p>
                <p className="text-3xl font-bold">Moderate</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="apple-card p-8">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-3">
              <BarChart3 size={20} className="text-[#007AFF]" />
              Wealth Projection
            </h3>
            <div className="aspect-square bg-[#f5f5f7] dark:bg-white/5 rounded-2xl flex flex-col items-center justify-center border border-dashed border-gray-300 dark:border-white/10 p-8 text-center gap-4">
              <div className="w-12 h-12 bg-gray-200 dark:bg-white/10 rounded-full flex items-center justify-center">
                <TrendingUp size={24} className="text-gray-400" />
              </div>
              <p className="text-sm text-[#86868b] leading-relaxed">Wealth visualization will appear here once goals are finalized.</p>
            </div>
          </div>

          <div className="apple-card p-8 bg-[#f5f5f7]/50 dark:bg-white/5">
            <h4 className="text-sm font-bold uppercase tracking-widest text-[#86868b] mb-6">Action Items</h4>
            <ul className="space-y-4">
              {[
                "Refine 5-year business goal details",
                "Link primary bank account for live tracking",
                "Schedule quarterly pilot review"
              ].map((step, i) => (
                <li key={i} className="text-sm font-medium flex items-start gap-4 group">
                  <div className="w-6 h-6 rounded-full bg-white dark:bg-[#1c1c1e] border border-gray-200 dark:border-white/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:border-[#007AFF] transition-colors">
                    <CheckCircle2 size={14} className="text-transparent group-hover:text-[#007AFF] transition-colors" />
                  </div>
                  <span className="text-[#1d1d1f] dark:text-[#f5f5f7]">{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
