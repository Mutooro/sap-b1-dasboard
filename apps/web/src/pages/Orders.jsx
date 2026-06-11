import { useState } from 'react';
import { useB1Query } from '@/hooks/useB1Query';
import { api } from '@/lib/b1Client';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Table, TableHead, TableBody, TableRow, TableHeader, TableCell } from '@/components/ui/Table';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatDate, formatCurrency } from '@/lib/utils';
import { Link } from 'react-router-dom';
import { Filter, ShoppingCart, AlertCircle } from 'lucide-react';

export function Orders() {
  const [status, setStatus] = useState('all');

  const { data, isLoading, isError, error } = useB1Query({
    queryKey: ['orders', status],
    queryFn: () =>
      api.orders.list(status !== 'all' ? `?status=${status}&limit=50` : '?limit=50'),
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
          <p className="text-sm text-gray-500 mt-1">
            {data ? `${data.length} orders` : 'Manage sales orders'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-500" />
          <select
            id="orders-status-filter"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border border-gray-300 rounded-md text-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Orders</option>
            <option value="open">Open</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          {/* Loading */}
          {isLoading && (
            <div className="p-6 space-y-3">
              {[...Array(6)].map((_, i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          )}

          {/* Error */}
          {isError && (
            <div className="flex flex-col items-center justify-center py-16 text-center gap-3">
              <AlertCircle className="w-10 h-10 text-red-400" />
              <p className="font-medium text-gray-700">Failed to load orders</p>
              <p className="text-sm text-gray-500 max-w-sm">
                {error?.message || 'Could not reach SAP B1 Service Layer. Check your VPN connection.'}
              </p>
            </div>
          )}

          {/* Empty state */}
          {!isLoading && !isError && data?.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center gap-3">
              <ShoppingCart className="w-10 h-10 text-gray-300" />
              <p className="font-medium text-gray-500">No orders found</p>
              <p className="text-sm text-gray-400">
                {status !== 'all' ? `No ${status} orders match your filter.` : 'No orders in the system.'}
              </p>
            </div>
          )}

          {/* Data table */}
          {!isLoading && !isError && data?.length > 0 && (
            <Table>
              <TableHead>
                <TableRow>
                  <TableHeader>Order #</TableHeader>
                  <TableHeader>Customer</TableHeader>
                  <TableHeader>Order Date</TableHeader>
                  <TableHeader>Delivery Date</TableHeader>
                  <TableHeader>Total</TableHeader>
                  <TableHeader>Status</TableHeader>
                </TableRow>
              </TableHead>
              <TableBody>
                {data.map((order) => (
                  <TableRow key={order.DocEntry}>
                    <TableCell>
                      <Link
                        to={`/orders/${order.DocEntry}`}
                        className="text-blue-600 hover:underline font-medium"
                      >
                        {order.DocNum}
                      </Link>
                    </TableCell>
                    <TableCell>{order.CardName || order.CardCode}</TableCell>
                    <TableCell>{formatDate(order.DocDate)}</TableCell>
                    <TableCell>{formatDate(order.DocDueDate)}</TableCell>
                    <TableCell>{formatCurrency(order.DocTotal)}</TableCell>
                    <TableCell>
                      <Badge
                        variant={order.DocumentStatus === 'bost_Open' ? 'warning' : 'success'}
                      >
                        {order.DocumentStatus === 'bost_Open' ? 'Open' : 'Closed'}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
