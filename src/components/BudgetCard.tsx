import { DollarSign, Wallet, CreditCard, TrendingUp } from 'lucide-react';

interface BudgetCardProps {
  dailyAmount: number;
  totalDays: number;
}

export default function BudgetCard({ dailyAmount, totalDays }: BudgetCardProps) {
  const total = dailyAmount * totalDays;

  return (
    <div className="bg-indigo-600 rounded-3xl p-5 text-white flex flex-col justify-between shadow-lg shadow-indigo-100 relative overflow-hidden h-48">
      <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-xl" />
      <div className="relative z-10">
        <h3 className="text-sm font-medium opacity-80 uppercase tracking-wider text-[10px]">Daily Budget Est.</h3>
        <p className="text-3xl font-bold mt-1">${dailyAmount}</p>
        <p className="text-xs opacity-70 mt-1">Total: ${total} for {totalDays} days</p>
      </div>
      <div className="flex items-center gap-2 text-[10px] font-black uppercase bg-white/10 p-2 rounded-xl border border-white/5 relative z-10">
        <TrendingUp size={12} className="text-yellow-300" />
        Moderate Spending Plan
      </div>
    </div>
  );
}
