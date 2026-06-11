import { useParams } from 'react-router-dom';
import { useB1Query } from '@/hooks/useB1Query';
import { api } from '@/lib/b1Client';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Table, TableHead, TableBody, TableRow, TableHeader, TableCell } from '@/components/ui/Table';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatDate, formatCurrency } from '@/lib/utils';
import { ArrowLeft, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';

export function OrderDetail() {
  const { id } = useParams();

  const { data: order, isLoading } = useB1Query({
    queryKey: ['orders', id],
    queryFn: () => api.orders.get(id),
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-48" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (!order) {
    return <div className="text-center py-12 text-gray-500">Order not found</div>;
  }

  const isOpen = order.DocumentStatus === 'bost_Open';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/orders" className="text-gray-500 hover:text-gray-700">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Order #{order.DocNum}</h1>
            <p className="text-sm text-gray-500">DocEntry: {order.DocEntry}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant={isOpen ? 'warning' : 'success'}>
            {isOpen ? 'Open' : 'Closed'}
          </Badge>
          <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-50">
            <Printer className="w-4 h-4" />
            Print
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader><CardTitle className="text-sm">Customer</CardTitle></CardHeader>
          <CardContent>
            <p className="font-medium">{order.CardName || order.CardCode}</p>
            <p className="text-sm text-gray-500 mt-1">{order.CardCode}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-sm">Order Date</CardTitle></CardHeader>
          <CardContent>
            <p className="font-medium">{formatDate(order.DocDate)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-sm">Total Amount</CardTitle></CardHeader>
          <CardContent>
            <p className="font-medium text-lg">{formatCurrency(order.DocTotal)}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Order Lines</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHead>
              <TableRow>
                <TableHeader>#</TableHeader>
                <TableHeader>Item Code</TableHeader>
                <TableHeader>Description</TableHeader>
                <TableHeader className="text-right">Quantity</TableHeader>
                <TableHeader className="text-right">Unit Price</TableHeader>
                <TableHeader className="text-right">Line Total</TableHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {order.DocumentLines?.map((line) => (
                <TableRow key={line.LineNum}>
                  <TableCell>{line.LineNum + 1}</TableCell>
                  <TableCell className="font-mono text-xs">{line.ItemCode}</TableCell>
                  <TableCell>{line.ItemDescription}</TableCell>
                  <TableCell className="text-right">{line.Quantity}</TableCell>
                  <TableCell className="text-right">{formatCurrency(line.Price)}</TableCell>
                  <TableCell className="text-right font-medium">{formatCurrency(line.LineTotal)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
