import { useB1Query } from '@/hooks/useB1Query';
import { api } from '@/lib/b1Client';
import { KPICard } from './KPICard';
import { Skeleton } from '@/components/ui/Skeleton';

export function KPIGrid() {
  const { data, isLoading, error } = useB1Query({
    queryKey: ['dashboard', 'kpis'],
    queryFn: api.dashboard.getKPIs,
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-32" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
        Failed to load KPIs: {error.message}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {data?.kpis?.map((kpi) => (
        <KPICard key={kpi.id} {...kpi} />
      ))}
    </div>
  );
}
