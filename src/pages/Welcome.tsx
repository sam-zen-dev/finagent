import { Rocket, ShieldCheck, TrendingUp, PieChart } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Welcome() {
  const features = [
    {
      title: "Smart Financial Pilot",
      desc: "Get personalized guidance on short and long-term financial decisions.",
      icon: Rocket,
      color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
    },
    {
      title: "Data-Driven Insights",
      desc: "Leverage open data and your personal metrics for accurate forecasting.",
      icon: TrendingUp,
      color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400"
    },
    {
      title: "Secure & Private",
      desc: "Your financial data stays protected with industry-standard encryption.",
      icon: ShieldCheck,
      color: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400"
    },
    {
      title: "Long-term Planning",
      desc: "Map out your 3, 5, and 10-year goals and see if they're on track.",
      icon: PieChart,
      color: "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400"
    }
  ]

  return (
    <div className="space-y-12 py-6">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Navigate Your Financial Future
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          FinAgent helps you pilot your financial decisions with AI-powered guidance tailored to your personal goals and data.
        </p>
        <div className="pt-4">
          <Link
            to="/profile"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-all"
          >
            Start Your Financial Journey
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((f, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
            <div className={`inline-flex p-3 rounded-lg ${f.color} mb-4`}>
              <f.icon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">{f.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              {f.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl p-8 border border-emerald-100 dark:border-emerald-800/50">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 space-y-4">
            <h2 className="text-2xl font-bold text-emerald-900 dark:text-emerald-300">Ready to make a big decision?</h2>
            <p className="text-emerald-700 dark:text-emerald-400/80">
              Whether you're buying a home, planning for retirement, or starting a business, FinAgent provides the data-backed confidence you need.
            </p>
          </div>
          <Link 
            to="/pilot" 
            className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors whitespace-nowrap"
          >
            Ask Agent Now
          </Link>
        </div>
      </div>
    </div>
  )
}
