import { useState, useMemo } from 'react'
import { Info, TrendingUp, Home, ArrowRight, Wallet, Percent, CheckCircle2, Calculator, Landmark, HelpCircle } from 'lucide-react'

export function RentVsBuy() {
  // User Inputs
  const [housePrice, setHousePrice] = useState(1750000)
  const [interestRate, setInterestRate] = useState(5.5)
  const [downPaymentPct, setDownPaymentPct] = useState(20)
  const [monthlyRent, setMonthlyRent] = useState(4200)
  const [rentIncreasePct, setRentIncreasePct] = useState(5)
  const [taxBracket, setTaxBracket] = useState(45)
  const [spyReturn, setSpyReturn] = useState(12)
  const [housingReturn, setHousingReturn] = useState(10)
  const [inflation, setInflation] = useState(3)
  const [rentalSize, setRentalSize] = useState('1b1b')

  // Core Financial Engine
  const financialData = useMemo(() => {
    const totalYears = 30
    const months = totalYears * 12
    const downPayment = housePrice * (downPaymentPct / 100)
    const loanAmount = housePrice - downPayment
    const monthlyRate = interestRate / 100 / 12
    const numPayments = 30 * 12
    const mortgagePI = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1)
    
    const propTaxRate = 0.012
    const insuranceRate = 0.003
    const maintenanceRate = 0.01
    const TAX_DEDUCTIBLE_LOAN_LIMIT = 750000
    const STANDARD_DEDUCTION = 30000 
    const SALT_CAP = 10000

    let accumulatedTaxSavings = 0
    let cumulativeMaintenance = 0
    let investmentPortfolio = downPayment 
    
    let currentHouseValue = housePrice
    let currentRent = monthlyRent
    let currentPropTax = (housePrice * propTaxRate) / 12
    let currentInsurance = (housePrice * insuranceRate) / 12
    let currentMaintenance = (housePrice * maintenanceRate) / 12
    let remainingBalance = loanAmount

    const timeline = []
    const summaryMilestones = [3, 5, 10, 20, 30]

    for (let m = 1; m <= months; m++) {
      const prevWealthRent = investmentPortfolio

      // 1. BUYING CALCULATIONS
      const interestPaid = remainingBalance * monthlyRate
      const principalPaid = mortgagePI - interestPaid
      remainingBalance = Math.max(0, remainingBalance - principalPaid)
      
      const deductibleInterest = interestPaid * Math.min(1, TAX_DEDUCTIBLE_LOAN_LIMIT / loanAmount)
      const totalItemized = (deductibleInterest * 12) + SALT_CAP 
      const yearlyIncrementalBenefit = Math.max(0, totalItemized - STANDARD_DEDUCTION) * (taxBracket / 100)
      const monthlyTaxBenefit = yearlyIncrementalBenefit / 12
      
      accumulatedTaxSavings += monthlyTaxBenefit
      cumulativeMaintenance += currentMaintenance
      
      const totalMonthlyBuyGross = mortgagePI + currentPropTax + currentInsurance + currentMaintenance
      const monthlyNetBuyCost = totalMonthlyBuyGross - monthlyTaxBenefit
      
      const equity = currentHouseValue - remainingBalance

      // 2. RENTING CALCULATIONS
      // Renter spends same baseline (Buy Gross). Difference is invested.
      const monthlySavingsToInvest = totalMonthlyBuyGross - currentRent
      
      investmentPortfolio *= (1 + spyReturn / 100 / 12)
      if (monthlySavingsToInvest > 0) {
        investmentPortfolio += monthlySavingsToInvest
      }

      // 3. POSITIONS
      // Total Wealth Buy = Initial Cap + Total Principal + Appreciation + Total Tax Benefits - Total Maintenance
      const cumulativePrincipal = loanAmount - remainingBalance
      const totalAppreciation = currentHouseValue - housePrice
      const totalWealthBuy = downPayment + cumulativePrincipal + totalAppreciation + accumulatedTaxSavings - cumulativeMaintenance
      const totalWealthRent = investmentPortfolio

      if (m % 12 === 0 || m === 1) {
        timeline.push({
          month: m,
          year: m / 12,
          prevWealthRent,
          interestPaid,
          taxSaving: accumulatedTaxSavings,
          monthlyTaxBenefit,
          cumulativeMaintenance,
          cumulativePrincipal,
          totalAppreciation,
          monthlyBuyGross: totalMonthlyBuyGross,
          monthlyNetBuyCost,
          monthlyRent: currentRent,
          totalWealthBuy,
          totalWealthRent,
          monthlyNetGainRent: monthlySavingsToInvest,
          equity,
          downPayment,
          houseValue: currentHouseValue
        })
      }

      if (m % 12 === 0) {
        currentHouseValue *= (1 + housingReturn / 100)
        currentRent *= (1 + rentIncreasePct / 100)
        currentPropTax *= (1 + inflation / 100)
        currentInsurance *= (1 + inflation / 100)
        currentMaintenance *= (1 + inflation / 100)
      }
    }

    const summary = summaryMilestones.map(yr => {
      const dp = timeline.find(d => Math.round(d.year) === yr) || timeline[timeline.length - 1]
      return {
        year: yr,
        buyNW: dp.totalWealthBuy,
        rentNW: dp.totalWealthRent,
        better: dp.totalWealthBuy > dp.totalWealthRent ? 'Buy' : 'Rent',
        diff: Math.abs(dp.totalWealthBuy - dp.totalWealthRent)
      }
    })

    return { timeline, summary, breakEvenMonth: timeline.find(d => d.totalWealthBuy > d.totalWealthRent)?.month || -1, mortgagePI, loanAmount, downPayment, totalMonthlyBuy: mortgagePI + (housePrice * 0.025 / 12) }
  }, [housePrice, interestRate, downPaymentPct, monthlyRent, rentIncreasePct, taxBracket, spyReturn, housingReturn, inflation])

  const LineChart = ({ data }: { data: any[] }) => {
    const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
    const width = 1200
    const height = 400
    const padding = 60
    const maxVal = Math.max(...data.map(d => Math.max(d.totalWealthBuy, d.totalWealthRent)))
    const minVal = Math.min(...data.map(d => Math.min(d.totalWealthBuy, d.totalWealthRent)))
    const range = maxVal - minVal
    const getY = (val: number) => height - padding - ((val - minVal) / (range || 1)) * (height - 2 * padding)
    const getX = (index: number) => padding + (index / (data.length - 1)) * (width - 2 * padding)

    return (
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible cursor-crosshair" onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * width;
        const index = Math.round(((x - padding) / (width - 2 * padding)) * (data.length - 1));
        if (index >= 0 && index < data.length) setHoveredIdx(index);
      }} onMouseLeave={() => setHoveredIdx(null)}>
        {[0, 0.25, 0.5, 0.75, 1].map(p => (
          <line key={p} x1={padding} y1={getY(minVal + p * range)} x2={width - padding} y2={getY(minVal + p * range)} stroke="currentColor" className="text-gray-100 dark:text-white/5" />
        ))}
        <text x={padding - 10} y={getY(maxVal)} className="text-[10px] fill-gray-400" textAnchor="end">${Math.round(maxVal/1000000)}M</text>
        <text x={padding - 10} y={getY(minVal)} className="text-[10px] fill-gray-400" textAnchor="end">${Math.round(minVal/1000)}k</text>
        <path d={data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(d.totalWealthRent)}`).join(' ')} fill="none" stroke="#32D74B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d={data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(d.totalWealthBuy)}`).join(' ')} fill="none" stroke="#007AFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        {hoveredIdx !== null && (
          <g>
            <line x1={getX(hoveredIdx)} y1={padding} x2={getX(hoveredIdx)} y2={height - padding} stroke="#86868b" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx={getX(hoveredIdx)} cy={getY(data[hoveredIdx].totalWealthBuy)} r="6" fill="#007AFF" stroke="white" strokeWidth="2" />
            <circle cx={getX(hoveredIdx)} cy={getY(data[hoveredIdx].totalWealthRent)} r="6" fill="#32D74B" stroke="white" strokeWidth="2" />
            <g transform={`translate(${getX(hoveredIdx) + (hoveredIdx > data.length / 2 ? -220 : 20)}, ${height / 2 - 40})`}>
              <rect width="200" height="90" rx="12" fill="white" className="shadow-xl" filter="drop-shadow(0 10px 15px rgba(0,0,0,0.1))" />
              <text x="15" y="25" className="text-[12px] font-bold fill-gray-400 uppercase tracking-widest">Year {Math.round(data[hoveredIdx].year)}</text>
              <text x="15" y="50" className="text-[14px] font-bold fill-[#007AFF]">Wealth Buy: ${Math.round(data[hoveredIdx].totalWealthBuy).toLocaleString()}</text>
              <text x="15" y="75" className="text-[14px] font-bold fill-[#32D74B]">Wealth Rent: ${Math.round(data[hoveredIdx].totalWealthRent).toLocaleString()}</text>
            </g>
          </g>
        )}
      </svg>
    )
  }

  return (
    <div className="space-y-8 pb-20 text-[#1d1d1f] dark:text-[#f5f5f7]">
      <section className="text-center space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">30-Year Wealth Projection</h1>
        <p className="text-lg text-[#86868b] max-w-3xl mx-auto">Comparing total walk-away assets including initial ${financialData.downPayment.toLocaleString()} capital.</p>
      </section>

      {/* Row 1: Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="apple-card p-6 space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2"><Home className="w-5 h-5 text-[#007AFF]" /> Property Details</h3>
          <div className="space-y-4">
            <div className="space-y-1"><label className="text-[10px] font-bold text-[#86868b] uppercase tracking-widest ml-1">House Price</label><div className="relative"><span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium text-sm">$</span><input type="number" step="10000" value={housePrice} onChange={(e) => setHousePrice(Number(e.target.value))} className="apple-input w-full !pl-10 py-2" /></div></div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1"><label className="text-[10px] font-bold text-[#86868b] uppercase tracking-widest ml-1">Interest Rate</label><input type="number" step="0.1" value={interestRate} onChange={(e) => setInterestRate(Number(e.target.value))} className="apple-input w-full pr-7 py-2" /></div>
              <div className="space-y-1"><label className="text-[10px] font-bold text-[#86868b] uppercase tracking-widest ml-1">Down Payment</label><input type="number" step="1" value={downPaymentPct} onChange={(e) => setDownPaymentPct(Number(e.target.value))} className="apple-input w-full pr-7 py-2" /></div>
            </div>
          </div>
        </div>

        <div className="apple-card p-6 space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2"><Wallet className="w-5 h-5 text-[#5856D6]" /> Personal Info</h3>
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-[#86868b] uppercase tracking-widest ml-1">Combined Tax Rate</label>
              <div className="relative"><input type="number" step="0.1" value={taxBracket} onChange={(e) => setTaxBracket(Number(e.target.value))} className="apple-input w-full pr-7 py-2" /><Percent className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" /></div>
              <p className="text-[10px] text-[#86868b] pt-1">Savings calculated relative to $30k Standard Deduction.</p>
            </div>
          </div>
        </div>

        <div className="apple-card p-6 space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2"><TrendingUp className="w-5 h-5 text-[#32D74B]" /> Market Assumptions</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1"><label className="text-[10px] font-bold text-[#86868b] uppercase tracking-widest ml-1">Monthly Rent</label><input type="number" step="100" value={monthlyRent} onChange={(e) => setMonthlyRent(Number(e.target.value))} className="apple-input w-full py-2" /></div>
              <div className="space-y-1"><label className="text-[10px] font-bold text-[#86868b] uppercase tracking-widest ml-1">Rent Increase</label><input type="number" step="0.1" value={rentIncreasePct} onChange={(e) => setRentIncreasePct(Number(e.target.value))} className="apple-input w-full pr-7 py-2" /></div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1"><label className="text-[10px] font-bold text-[#86868b] uppercase tracking-widest ml-1">S&P 500</label><input type="number" step="0.5" value={spyReturn} onChange={(e) => setSpyReturn(Number(e.target.value))} className="apple-input w-full py-2" /></div>
              <div className="space-y-1"><label className="text-[10px] font-bold text-[#86868b] uppercase tracking-widest ml-1">Apprec.</label><input type="number" step="0.5" value={housingReturn} onChange={(e) => setHousingReturn(Number(e.target.value))} className="apple-input w-full py-2" /></div>
              <div className="space-y-1"><label className="text-[10px] font-bold text-[#86868b] uppercase tracking-widest ml-1">Inflation</label><input type="number" step="0.1" value={inflation} onChange={(e) => setInflation(Number(e.target.value))} className="apple-input w-full py-2" /></div>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {financialData.summary.map((res) => (
          <div key={res.year} className={cn("apple-card p-4 text-center space-y-3 border-2 transition-all hover:scale-105", res.better === 'Buy' ? "border-[#007AFF]/20 bg-[#007AFF]/5" : "border-[#32D74B]/20 bg-[#32D74B]/5")}>
            <p className="text-[9px] font-bold text-[#86868b] uppercase tracking-[0.2em]">{res.year} Years</p>
            <div className="space-y-1"><p className="text-xl font-extrabold">{res.better}</p><p className={cn("text-lg font-bold", res.better === 'Buy' ? "text-[#007AFF]" : "text-[#32D74B]")}>+${Math.round(res.diff/1000).toLocaleString()}k</p></div>
            <div className="pt-2 border-t border-gray-100 dark:border-white/5 space-y-1 text-[10px]">
              <div className="flex justify-between"><span>Wealth (Buy)</span><span className="font-bold text-[#007AFF]">${Math.round(res.buyNW/1000).toLocaleString()}k</span></div>
              <div className="flex justify-between"><span>Wealth (Rent)</span><span className="font-bold text-[#32D74B]">${Math.round(res.rentNW/1000).toLocaleString()}k</span></div>
            </div>
          </div>
        ))}
      </div>

      <div className="apple-card p-8 space-y-6">
        <div className="flex items-center justify-between"><h3 className="text-xl font-bold">30-Year Wealth Projection</h3>{financialData.breakEvenMonth !== -1 && (<div className="bg-[#f5f5f7] dark:bg-white/5 px-4 py-2 rounded-xl flex items-center gap-2 border border-gray-100 dark:border-white/5 shadow-sm"><CheckCircle2 className="w-4 h-4 text-[#32D74B]" /><span className="font-bold text-sm">Wealth Break-even: {Math.floor(financialData.breakEvenMonth / 12)}y {financialData.breakEvenMonth % 12}m</span></div>)}</div>
        <div className="p-4 bg-white dark:bg-black/20 rounded-2xl"><LineChart data={financialData.timeline} /></div>
      </div>

      <div className="apple-card overflow-hidden">
        <div className="p-8 bg-gray-50/50 dark:bg-white/5 border-b border-gray-100 dark:border-white/5">
          <h3 className="text-2xl font-bold mb-6 text-[#1d1d1f] dark:text-white">Yearly Wealth Breakdown</h3>
          
          <div className="bg-blue-50 dark:bg-blue-900/20 p-5 rounded-2xl flex items-start gap-4 border border-blue-100 dark:border-blue-900/10 mb-8">
            <HelpCircle size={20} className="text-blue-600 shrink-0 mt-1" />
            <div className="space-y-2">
              <p className="text-xs font-bold text-blue-900 dark:text-blue-300 uppercase tracking-wider">How to read this table</p>
              <p className="text-xs text-blue-800/80 dark:text-blue-400/80 leading-relaxed">
                Both paths use the <b>Monthly Buy (Gross)</b> as the committed budget. In the renting scenario, any cash not spent on rent is invested in stocks. 
                The <b>Net Buy Cost</b> is your actual check amount minus the tax subsidy you get back from the government.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 p-6 bg-white dark:bg-white/5 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm text-sm">
            <div className="space-y-1.5"><p className="text-[10px] font-bold text-[#86868b] uppercase tracking-widest">Initial Capital</p><p className="text-xl font-bold">${financialData.downPayment.toLocaleString()}</p></div>
            <div className="space-y-1.5 border-l border-gray-100 dark:border-white/5 pl-8"><p className="text-[10px] font-bold text-[#86868b] uppercase tracking-widest">Fixed Mortgage (P&I)</p><p className="text-xl font-bold">${Math.round(financialData.mortgagePI).toLocaleString()}</p></div>
            <div className="space-y-1.5 border-l border-gray-100 dark:border-white/5 pl-8"><p className="text-[10px] font-bold text-[#86868b] uppercase tracking-widest">Net Year 1 Buy Cost</p><p className="text-xl font-bold text-[#007AFF]">${Math.round(financialData.timeline[0].monthlyNetBuyCost).toLocaleString()}</p></div>
            <div className="space-y-1.5 border-l border-gray-100 dark:border-white/5 pl-8"><p className="text-[10px] font-bold text-[#86868b] uppercase tracking-widest">Monthly Tax Saving</p><p className="text-xl font-bold text-[#32D74B]">${Math.round(financialData.timeline[0].monthlyTaxBenefit).toLocaleString()}</p></div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1200px]">
            <thead>
              <tr className="text-[10px] font-bold uppercase tracking-widest text-[#86868b] bg-[#f5f5f7] dark:bg-white/5">
                <th className="px-6 py-4 border-r border-gray-200/50 dark:border-white/5">Time</th>
                <th className="px-6 py-4 text-[#007AFF]">Monthly Net Buy Cost</th>
                <th className="px-6 py-4 text-[#32D74B] border-r border-gray-200/50 dark:border-white/5">Monthly Rent</th>
                <th className="px-6 py-4 text-right bg-blue-50/50 dark:bg-blue-900/10 border-r border-gray-200/50 dark:border-white/5">Yearly Total Wealth if Buy</th>
                <th className="px-6 py-4 text-right bg-emerald-50/30 dark:bg-emerald-900/5">Monthly Net Gain if Rent</th>
                <th className="px-6 py-4 text-right bg-emerald-50/50 dark:bg-emerald-900/10">Yearly Total Wealth if Rent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-white/5 text-sm font-medium">
              {financialData.timeline.map((row, idx) => {
                const prevNW = idx === 0 ? financialData.downPayment : financialData.timeline[idx-1].totalWealthRent;
                const multiplier = (1 + spyReturn/100).toFixed(2);
                return (
                  <tr key={row.month} className="hover:bg-[#f5f5f7] dark:hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 text-[#86868b] border-r border-gray-200/50 dark:border-white/5">Year {Math.round(row.year)}</td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-[#007AFF]">${Math.round(row.monthlyNetBuyCost).toLocaleString()}</span>
                        <span className="text-[9px] text-[#86868b] whitespace-nowrap">(${Math.round(row.monthlyBuyGross).toLocaleString()} Gross - ${Math.round(row.monthlyTaxBenefit).toLocaleString()} Tax)</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 border-r border-gray-200/50 dark:border-white/5">${Math.round(row.monthlyRent).toLocaleString()}</td>
                    <td className="px-6 py-4 text-right bg-blue-50/50 dark:bg-blue-900/10 border-r border-gray-200/50 dark:border-white/5">
                      <div className="flex flex-col items-end">
                        <span className="font-bold text-[#1d1d1f] dark:text-white">${Math.round(row.totalWealthBuy).toLocaleString()}</span>
                        <span className="text-[9px] text-[#86868b] whitespace-nowrap">
                          (${Math.round(row.downPayment).toLocaleString()} Cap + ${Math.round(row.cumulativePrincipal).toLocaleString()} Princ + ${Math.round(row.totalAppreciation).toLocaleString()} Appr + ${Math.round(row.taxSaving).toLocaleString()} Tax - ${Math.round(row.cumulativeMaintenance).toLocaleString()} Maint)
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right bg-emerald-50/30 dark:bg-emerald-900/5">
                      <div className="flex flex-col items-end">
                        <span className="text-[#32D74B] font-bold">${Math.round(row.monthlyNetGainRent).toLocaleString()}</span>
                        <span className="text-[9px] text-[#86868b] whitespace-nowrap">(${Math.round(row.monthlyBuyGross).toLocaleString()} Budget - ${Math.round(row.monthlyRent).toLocaleString()} Rent)</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right bg-emerald-50/50 dark:bg-emerald-900/10">
                      <div className="flex flex-col items-end">
                        <span className="font-bold text-[#1d1d1f] dark:text-white">${Math.round(row.totalWealthRent).toLocaleString()}</span>
                        <span className="text-[9px] text-[#86868b] whitespace-nowrap">
                          (${Math.round(prevNW).toLocaleString()} * {multiplier} + ${Math.round(row.monthlyNetGainRent).toLocaleString()} * 12)
                        </span>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-[10px]">
        <div className="apple-card p-6 border-blue-100 dark:border-blue-900/10">
          <h4 className="text-lg font-bold flex items-center gap-2 text-[#007AFF]"><Home size={20} /> Buying Wealth Logic</h4>
          <p className="text-sm text-[#86868b] leading-relaxed mt-2"><b>Yearly Total Wealth if Buy:</b> Initial Capital + Cumulative Principal Paydown + Total Home Appreciation + Total Tax Benefits - Total Maintenance. This is your conservative net asset value.</p>
        </div>
        <div className="apple-card p-6 border-emerald-100 dark:border-emerald-900/10">
          <h4 className="text-lg font-bold flex items-center gap-2 text-[#32D74B]"><TrendingUp size={20} /> Renting Wealth Logic</h4>
          <p className="text-sm text-[#86868b] leading-relaxed mt-2"><b>Yearly Total Wealth if Rent:</b> Portfolio value compounding initial capital and monthly savings at the market return rate.</p>
        </div>
      </div>
    </div>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ')
}
