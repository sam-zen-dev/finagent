import { NavLink, Outlet } from 'react-router-dom'
import { Wallet, Home, User, Target, BrainCircuit, Activity, Calculator } from 'lucide-react'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function Layout() {
  const navItems = [
    { name: 'Welcome', href: '/', icon: Home },
    { name: 'Profile', href: '/profile', icon: User },
    { name: 'Goals', href: '/goals', icon: Target },
    { name: 'Rent vs Buy', href: '/rent-vs-buy', icon: Calculator },
    { name: 'Pilot', href: '/pilot', icon: BrainCircuit },
    { name: 'Guidance', href: '/guidance', icon: Activity },
  ]

  return (
    <div className="flex h-screen bg-[#f5f5f7] dark:bg-black text-[#1d1d1f] dark:text-[#f5f5f7]">
      {/* Sidebar */}
      <aside className="w-64 bg-white/80 dark:bg-[#1c1c1e]/80 backdrop-blur-xl border-r border-gray-200/50 dark:border-white/5 flex flex-col">
        <div className="p-8 flex items-center gap-3">
          <div className="bg-[#007AFF] p-2 rounded-xl shadow-lg shadow-blue-500/20">
            <Wallet className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-semibold tracking-tight">FinAgent</h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200",
                  isActive 
                    ? "bg-[#007AFF] text-white shadow-md shadow-blue-500/20"
                    : "text-[#86868b] hover:bg-gray-100 dark:hover:bg-white/5 hover:text-[#1d1d1f] dark:hover:text-white"
                )
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-gray-400")} />
                  {item.name}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        
        <div className="p-6 border-t border-gray-200/50 dark:border-white/5">
          <div className="bg-gray-50 dark:bg-white/5 p-4 rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#007AFF] to-[#5856D6] flex items-center justify-center text-white font-bold text-sm shadow-inner">
              JD
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold truncate">John Doe</p>
              <p className="text-xs text-[#86868b] truncate">Premium Member</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-20 bg-white/80 dark:bg-[#1c1c1e]/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-white/5 flex items-center justify-between px-10">
          <h2 className="text-xl font-semibold tracking-tight">Financial Intelligence</h2>
          <div className="flex items-center gap-4">
            <button className="apple-button apple-button-primary shadow-lg shadow-blue-500/20">
              Get AI Advice
            </button>
          </div>
        </header>
        
        <div className="flex-1 overflow-y-auto p-10">
          <div className="max-w-[1600px] mx-auto">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  )
}
