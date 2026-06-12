import { useB1Query } from '@/hooks/useB1Query';
import { api } from '@/lib/b1Client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatCurrency } from '@/lib/utils';
import { TrendingUp, TrendingDown, DollarSign, Wallet, Activity } from 'lucide-react';

export function FinancialOverview() {
  const { data, isLoading, isError } = useB1Query({
    queryKey: ['financials', 'pl'],
    queryFn: () => api.financials.getProfitAndLoss(),
    refetchInterval: 300000, // 5 min
  });

  if (isLoading) {
    return <Skeleton className="h-48 w-full" />;
  }

  if (isError || !data) {
    return (
      <Card className="border-red-100 bg-red-50/50">
        <CardContent className="p-6 text-center text-red-600">
          Failed to load financial overview.
        </CardContent>
      </Card>
    );
  }

  const { totalRevenue, totalExpenses, netProfit, topExpenses } = data;
  const isProfit = netProfit >= 0;

  // Calculate widths for the ratio bar
  const maxVal = Math.max(totalRevenue, totalExpenses) || 1;
  const revPct = Math.round((totalRevenue / maxVal) * 100);
  const expPct = Math.round((totalExpenses / maxVal) * 100);

  return (
    <div className="grid gap-6 md:grid-cols-3 mb-6">
      <Card className="col-span-1 md:col-span-2 overflow-hidden border-none shadow-lg bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-medium text-slate-200 flex items-center">
            <Activity className="w-5 h-5 mr-2 text-blue-400" />
            Financial Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 hover:bg-slate-700/50 transition-colors">
              <div className="flex items-center text-sm text-slate-400 mb-1">
                <Wallet className="w-4 h-4 mr-1 text-emerald-400" /> Revenue
              </div>
              <div className="text-2xl font-bold text-white">{formatCurrency(totalRevenue)}</div>
            </div>
            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 hover:bg-slate-700/50 transition-colors">
              <div className="flex items-center text-sm text-slate-400 mb-1">
                <DollarSign className="w-4 h-4 mr-1 text-rose-400" /> Expenses
              </div>
              <div className="text-2xl font-bold text-white">{formatCurrency(totalExpenses)}</div>
            </div>
          </div>
          
          <div className="bg-slate-800/80 p-5 rounded-xl border border-slate-700/50">
            <div className="flex justify-between items-end mb-2">
              <div>
                <p className="text-sm font-medium text-slate-400">Net Profit</p>
                <div className={`text-3xl font-bold mt-1 flex items-center ${isProfit ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {isProfit ? <TrendingUp className="w-6 h-6 mr-2" /> : <TrendingDown className="w-6 h-6 mr-2" />}
                  {formatCurrency(netProfit)}
                </div>
              </div>
              <div className="text-right w-1/2">
                <div className="flex h-3 rounded-full overflow-hidden bg-slate-700 w-full">
                  <div className="bg-emerald-500 h-full" style={{ width: `${revPct}%` }} title="Revenue"></div>
                  <div className="bg-rose-500 h-full opacity-80" style={{ width: `${expPct}%` }} title="Expenses"></div>
                </div>
                <p className="text-xs text-slate-500 mt-2">Revenue vs Expense Ratio</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="col-span-1 shadow-md border-slate-200">
        <CardHeader className="pb-3 border-b">
          <CardTitle className="text-sm font-semibold flex items-center text-slate-700">
            <TrendingDown className="w-4 h-4 mr-2 text-rose-500" />
            Top Expenses
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="space-y-4">
            {topExpenses.length === 0 ? (
              <p className="text-sm text-slate-500 text-center py-4">No expenses recorded.</p>
            ) : (
              topExpenses.map((exp, idx) => (
                <div key={idx} className="flex justify-between items-center group">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-slate-700 group-hover:text-blue-600 transition-colors line-clamp-1">{exp.Name}</span>
                    <span className="text-xs text-slate-400">{exp.Code}</span>
                  </div>
                  <span className="text-sm font-semibold text-rose-600 bg-rose-50 px-2 py-1 rounded-md">
                    {formatCurrency(exp.Amount)}
                  </span>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
