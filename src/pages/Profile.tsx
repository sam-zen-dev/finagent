import { User, Mail, Briefcase, DollarSign, Wallet, Save, X } from 'lucide-react'

export function Profile() {
  return (
    <div className="space-y-10 py-6">
      <div className="flex items-center justify-between border-b border-gray-200/50 dark:border-white/5 pb-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-[#1d1d1f] dark:text-white sm:text-4xl">
            Personal Profile
          </h2>
          <p className="mt-2 text-[#86868b]">
            Tailor your financial pilot by providing your background details.
          </p>
        </div>
      </div>

      <div className="apple-card overflow-hidden">
        <div className="p-10 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            <div className="space-y-3">
              <label className="text-xs font-semibold text-[#86868b] uppercase tracking-widest ml-1">Full Name</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-[#007AFF] transition-colors">
                  <User size={20} />
                </div>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="apple-input w-full pl-12"
                />
              </div>
            </div>
            
            <div className="space-y-3">
              <label className="text-xs font-semibold text-[#86868b] uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-[#007AFF] transition-colors">
                  <Mail size={20} />
                </div>
                <input
                  type="email"
                  placeholder="john@apple.com"
                  className="apple-input w-full pl-12"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-semibold text-[#86868b] uppercase tracking-widest ml-1">Occupation</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-[#007AFF] transition-colors">
                  <Briefcase size={20} />
                </div>
                <input
                  type="text"
                  placeholder="Product Designer"
                  className="apple-input w-full pl-12"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-semibold text-[#86868b] uppercase tracking-widest ml-1">Annual Income ($)</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-[#007AFF] transition-colors">
                  <DollarSign size={20} />
                </div>
                <input
                  type="number"
                  placeholder="150000"
                  className="apple-input w-full pl-12"
                />
              </div>
            </div>
          </div>

          <div className="pt-10 border-t border-gray-100 dark:border-white/5">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
              <Wallet size={24} className="text-[#007AFF]" />
              Financial Assets
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-[#f5f5f7] dark:bg-white/5 p-6 rounded-2xl border border-transparent hover:border-blue-200 dark:hover:border-blue-900/30 transition-all group">
                <p className="text-xs font-semibold text-[#86868b] uppercase tracking-widest mb-2">Cash & Savings</p>
                <p className="text-2xl font-bold tracking-tight">$45,000</p>
              </div>
              <div className="bg-[#f5f5f7] dark:bg-white/5 p-6 rounded-2xl border border-transparent hover:border-blue-200 dark:hover:border-blue-900/30 transition-all">
                <p className="text-xs font-semibold text-[#86868b] uppercase tracking-widest mb-2">Investments</p>
                <p className="text-2xl font-bold tracking-tight">$128,500</p>
              </div>
              <div className="bg-[#f5f5f7] dark:bg-white/5 p-6 rounded-2xl border border-transparent hover:border-red-200 dark:hover:border-red-900/30 transition-all">
                <p className="text-xs font-semibold text-[#86868b] uppercase tracking-widest mb-2">Total Debt</p>
                <p className="text-2xl font-bold tracking-tight text-[#FF3B30]">$12,000</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-50/50 dark:bg-white/5 px-10 py-6 flex justify-end gap-4 border-t border-gray-200/50 dark:border-white/5">
          <button className="apple-button bg-gray-200 dark:bg-white/10 text-[#1d1d1f] dark:text-white px-6 py-2.5 flex items-center gap-2">
            <X size={18} />
            Cancel
          </button>
          <button className="apple-button apple-button-primary px-8 py-2.5 flex items-center gap-2 shadow-lg shadow-blue-500/20">
            <Save size={18} />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  )
}
