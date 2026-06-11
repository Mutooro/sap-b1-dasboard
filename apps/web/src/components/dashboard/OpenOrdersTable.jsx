import { useB1Query } from '@/hooks/useB1Query';
import { api } from '@/lib/b1Client';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Table, TableHead, TableBody, TableRow, TableHeader, TableCell } from '@/components/ui/Table';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatDate, formatCurrency } from '@/lib/utils';
import { Link } from 'react-router-dom';
import { AlertCircle, ShoppingCart } from 'lucide-react';

export function OpenOrdersTable() {
  const { data, isLoading, isError, error } = useB1Query({
    queryKey: ['orders', 'open'],
    queryFn: () => api.orders.list('?status=open&limit=10'),
  });

  if (isLoading) {
    return (
      <Card>
        <CardHeader><CardTitle>Open Orders</CardTitle></CardHeader>
        <CardContent><Skeleton className="h-48" /></CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex items-center justify-between">
        <CardTitle>Open Orders</CardTitle>
        <Link to="/orders" className="text-sm text-blue-600 hover:underline">
          View all
        </Link>
      </CardHeader>
      <CardContent>
        {isError ? (
          <div className="p-6 text-center text-red-700">
            <AlertCircle className="mx-auto mb-3 h-8 w-8" />
            <p className="font-semibold">Unable to load open orders</p>
            <p className="text-sm text-red-600">{error?.message || 'Please refresh the page.'}</p>
          </div>
        ) : !data?.length ? (
          <div className="p-6 text-center text-gray-600">
            <ShoppingCart className="mx-auto mb-3 h-8 w-8 text-gray-400" />
            <p className="font-semibold">No open orders found</p>
            <p className="text-sm text-gray-500">All orders are currently closed or there is no order data.</p>
          </div>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableHeader>Order #</TableHeader>
                <TableHeader>Customer</TableHeader>
                <TableHeader>Date</TableHeader>
                <TableHeader>Total</TableHeader>
                <TableHeader>Status</TableHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((order) => (
                <TableRow key={order.DocEntry}>
                  <TableCell>
                    <Link to={`/orders/${order.DocEntry}`} className="text-blue-600 hover:underline font-medium">
                      {order.DocNum}
                    </Link>
                  </TableCell>
                  <TableCell>{order.CardName || order.CardCode}</TableCell>
                  <TableCell>{formatDate(order.DocDate)}</TableCell>
                  <TableCell>{formatCurrency(order.DocTotal)}</TableCell>
                  <TableCell>
                    <Badge variant="warning">Open</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
