import { useB1Query } from '@/hooks/useB1Query';
import { api } from '@/lib/b1Client';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Table, TableHead, TableBody, TableRow, TableHeader, TableCell } from '@/components/ui/Table';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatCurrency } from '@/lib/utils';
import { AlertCircle, Box } from 'lucide-react';

export function Items() {
  const { data, isLoading, isError, error } = useB1Query({
    queryKey: ['items'],
    queryFn: () => api.items.list('?limit=100'),
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Items</h1>
        <p className="text-sm text-gray-500 mt-1">Inventory Items</p>
      </div>

      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <Skeleton className="h-96" />
          ) : isError ? (
            <div className="p-8 text-center text-red-700">
              <AlertCircle className="mx-auto mb-4 h-10 w-10" />
              <p className="font-semibold">Unable to load items</p>
              <p className="text-sm text-red-600">{error?.message || 'Please try again later.'}</p>
            </div>
          ) : !data?.length ? (
            <div className="p-8 text-center text-gray-600">
              <Box className="mx-auto mb-4 h-10 w-10 text-gray-400" />
              <p className="font-semibold">No inventory items found</p>
              <p className="text-sm text-gray-500">There are no items available in SAP B1 for this query.</p>
            </div>
          ) : (
            <Table>
              <TableHead>
                <TableRow>
                  <TableHeader>Item Code</TableHeader>
                  <TableHeader>Item Name</TableHeader>
                  <TableHeader>Type</TableHeader>
                  <TableHeader className="text-right">On Hand</TableHeader>
                  <TableHeader className="text-right">Committed</TableHeader>
                  <TableHeader className="text-right">On Order</TableHeader>
                  <TableHeader className="text-right">Avg Price</TableHeader>
                </TableRow>
              </TableHead>
              <TableBody>
                {data.map((item) => (
                  <TableRow key={item.ItemCode}>
                    <TableCell className="font-mono text-xs">{item.ItemCode}</TableCell>
                    <TableCell className="font-medium">{item.ItemName}</TableCell>
                    <TableCell>
                      <Badge variant="default">
                        {item.ItemType === 'itItems' ? 'Item' : item.ItemType}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">{item.QuantityOnStock}</TableCell>
                    <TableCell className="text-right">{item.QuantityOrderedByCustomers}</TableCell>
                    <TableCell className="text-right">{item.QuantityOrderedFromVendors}</TableCell>
                    <TableCell className="text-right">{formatCurrency(item.MovingAveragePrice)}</TableCell>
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
