import { useB1Query } from '@/hooks/useB1Query';
import { api } from '@/lib/b1Client';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Table, TableHead, TableBody, TableRow, TableHeader, TableCell } from '@/components/ui/Table';
import { Skeleton } from '@/components/ui/Skeleton';
import { AlertTriangle, AlertCircle, Package } from 'lucide-react';

export function InventoryAlerts() {
  const { data, isLoading, isError, error } = useB1Query({
    queryKey: ['items', 'low-stock'],
    queryFn: api.items.lowStock,
  });

  if (isLoading) {
    return (
      <Card>
        <CardHeader><CardTitle>Inventory Alerts</CardTitle></CardHeader>
        <CardContent><Skeleton className="h-48" /></CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex items-center gap-2">
        <AlertTriangle className="w-5 h-5 text-red-500" />
        <CardTitle>Inventory Alerts</CardTitle>
      </CardHeader>
      <CardContent>
        {isError ? (
          <div className="p-6 text-center text-red-700">
            <AlertCircle className="mx-auto mb-3 h-8 w-8" />
            <p className="font-semibold">Unable to load inventory alerts</p>
            <p className="text-sm text-red-600">{error?.message || 'Please refresh or check connectivity.'}</p>
          </div>
        ) : !data?.length ? (
          <div className="p-6 text-center text-gray-600">
            <Package className="mx-auto mb-3 h-8 w-8 text-gray-400" />
            <p className="font-semibold">No inventory alerts</p>
            <p className="text-sm text-gray-500">Inventory levels are within threshold.</p>
          </div>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableHeader>Item Code</TableHeader>
                <TableHeader>Item Name</TableHeader>
                <TableHeader>On Hand</TableHeader>
                <TableHeader>Min Level</TableHeader>
                <TableHeader>Status</TableHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.slice(0, 5).map((item) => (
                <TableRow key={item.ItemCode}>
                  <TableCell className="font-mono text-xs">{item.ItemCode}</TableCell>
                  <TableCell>{item.ItemName}</TableCell>
                  <TableCell>{item.QuantityOnStock}</TableCell>
                  <TableCell>{item.MinInventory}</TableCell>
                  <TableCell>
                    <Badge variant="danger">Low Stock</Badge>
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
