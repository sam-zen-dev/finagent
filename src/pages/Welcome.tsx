import { Rocket, ShieldCheck, TrendingUp, PieChart, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Welcome() {
  const features = [
    {
      title: "Smart Financial Pilot",
      desc: "Get personalized guidance on short and long-term financial decisions.",
      icon: Rocket,
      color: "text-[#007AFF] bg-blue-50 dark:bg-blue-900/10"
    },
    {
      title: "Rent vs Buy Analysis",
      desc: "Real-time comparison of home ownership vs market investment based on SP500 history.",
      icon: TrendingUp,
      color: "text-[#32D74B] bg-emerald-50 dark:bg-emerald-900/10"
    },
    {
      title: "Secure & Private",
      desc: "Your financial data stays protected with industry-standard encryption.",
      icon: ShieldCheck,
      color: "text-[#5856D6] bg-indigo-50 dark:bg-indigo-900/10"
    },
    {
      title: "Long-term Planning",
      desc: "Map out your 3, 5, and 10-year goals and see if they're on track.",
      icon: PieChart,
      color: "text-[#FF9500] bg-orange-50 dark:bg-orange-900/10"
    }
  ]

  return (
    <div className="space-y-20 py-10">
      <div className="text-center max-w-3xl mx-auto space-y-6">
        <h1 className="text-5xl font-bold tracking-tight text-[#1d1d1f] dark:text-white sm:text-6xl">
          Navigate your financial <span className="text-[#007AFF]">future.</span>
        </h1>
        <p className="text-xl text-[#86868b] leading-relaxed">
          FinAgent helps you pilot your financial decisions with intelligence tailored to your personal goals and market data.
        </p>
        <div className="pt-6 flex justify-center gap-4">
          <Link
            to="/rent-vs-buy"
            className="apple-button apple-button-primary px-8 py-4 text-lg shadow-xl shadow-blue-500/20"
          >
            Start Analyzing
          </Link>
          <Link
            to="/profile"
            className="apple-button bg-gray-100 dark:bg-white/5 text-[#1d1d1f] dark:text-white px-8 py-4 text-lg hover:bg-gray-200 dark:hover:bg-white/10"
          >
            Set Up Profile
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {features.map((f, i) => (
          <div key={i} className="apple-card p-10 flex flex-col items-start gap-6 transition-all hover:scale-[1.02] cursor-default">
            <div className={`p-4 rounded-2xl ${f.color}`}>
              <f.icon className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold">{f.title}</h3>
              <p className="text-[#86868b] leading-relaxed">
                {f.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="apple-card p-12 bg-gradient-to-br from-[#1d1d1f] to-[#424245] dark:from-[#1c1c1e] dark:to-[#2c2c2e] text-white border-none shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-20 opacity-10 group-hover:scale-110 transition-transform duration-700">
          <Rocket className="w-64 h-64" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl font-bold">Ready to make a big decision?</h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              Whether you're buying a home, planning for retirement, or starting a business, FinAgent provides the data-backed confidence you need.
            </p>
          </div>
          <Link 
            to="/pilot" 
            className="apple-button bg-white text-black px-10 py-4 text-lg font-bold hover:bg-gray-100 flex items-center gap-2"
          >
            Ask Agent Now
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  )
}
