import { useB1Query } from '@/hooks/useB1Query';
import { api } from '@/lib/b1Client';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import { AlertCircle } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';

export function SalesChart() {
  const { data, isLoading, isError, error } = useB1Query({
    queryKey: ['dashboard', 'sales-chart'],
    queryFn: () => api.dashboard.getSalesChart('month'),
  });

  if (isLoading) {
    return (
      <Card>
        <CardHeader><CardTitle>Sales Overview</CardTitle></CardHeader>
        <CardContent><Skeleton className="h-64" /></CardContent>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card>
        <CardHeader><CardTitle>Sales Overview</CardTitle></CardHeader>
        <CardContent className="p-8 text-center text-red-700">
          <AlertCircle className="mx-auto mb-4 h-10 w-10" />
          <p className="font-semibold">Failed to load sales chart</p>
          <p className="text-sm text-red-600">{error?.message || 'Please refresh to try again.'}</p>
        </CardContent>
      </Card>
    );
  }

  const chartData = data?.map((item) => ({
    date: item.DocDate?.substring(0, 10),
    amount: item.DocTotal || 0,
  })) || [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sales Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
            <Bar dataKey="amount" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
