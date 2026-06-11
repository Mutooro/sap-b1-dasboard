import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { formatCurrency, formatNumber, formatTrend } from '@/lib/utils';
import { cn } from '@/lib/utils';

const iconMap = {
  ShoppingCart: () => <span className="text-2xl">🛒</span>,
  Calendar: () => <span className="text-2xl">📅</span>,
  DollarSign: () => <span className="text-2xl">💰</span>,
  AlertTriangle: () => <span className="text-2xl">⚠️</span>,
  Users: () => <span className="text-2xl">👥</span>,
  Package: () => <span className="text-2xl">📦</span>,
};

const colorMap = {
  blue: 'bg-blue-50 text-blue-700',
  green: 'bg-green-50 text-green-700',
  emerald: 'bg-emerald-50 text-emerald-700',
  red: 'bg-red-50 text-red-700',
  yellow: 'bg-yellow-50 text-yellow-700',
};

export function KPICard({ title, value, format, trend, trendDirection, icon, color }) {
  const IconComponent = iconMap[icon] || iconMap.ShoppingCart;
  const colorClass = colorMap[color] || colorMap.blue;

  const formattedValue = format === 'currency' ? formatCurrency(value) : formatNumber(value);

  const TrendIcon = trendDirection === 'up' ? TrendingUp : trendDirection === 'down' ? TrendingDown : Minus;
  const trendColor = trendDirection === 'up' ? 'text-green-600' : trendDirection === 'down' ? 'text-red-600' : 'text-gray-500';

  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-500">{title}</p>
            <p className="mt-2 text-2xl font-bold text-gray-900">{formattedValue}</p>
            {trend !== undefined && (
              <div className={cn('mt-2 flex items-center gap-1 text-sm font-medium', trendColor)}>
                <TrendIcon className="w-4 h-4" />
                <span>{formatTrend(trend)}</span>
                <span className="text-gray-400 font-normal ml-1">vs last period</span>
              </div>
            )}
          </div>
          <div className={cn('p-3 rounded-lg', colorClass)}>
            <IconComponent />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
