import { useB1Query } from '@/hooks/useB1Query';
import { api } from '@/lib/b1Client';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Table, TableHead, TableBody, TableRow, TableHeader, TableCell } from '@/components/ui/Table';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatCurrency } from '@/lib/utils';
import { AlertCircle, Users } from 'lucide-react';

export function Customers() {
  const { data, isLoading, isError, error } = useB1Query({
    queryKey: ['customers'],
    queryFn: () => api.customers.list('?limit=100'),
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Customers</h1>
        <p className="text-sm text-gray-500 mt-1">Business Partners</p>
      </div>

      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <Skeleton className="h-96" />
          ) : isError ? (
            <div className="p-8 text-center text-red-700">
              <AlertCircle className="mx-auto mb-4 h-10 w-10" />
              <p className="font-semibold">Unable to load customers</p>
              <p className="text-sm text-red-600">{error?.message || 'Please check your connection and try again.'}</p>
            </div>
          ) : !data?.length ? (
            <div className="p-8 text-center text-gray-600">
              <Users className="mx-auto mb-4 h-10 w-10 text-gray-400" />
              <p className="font-semibold">No customers found</p>
              <p className="text-sm text-gray-500">There are no business partners available in SAP B1.</p>
            </div>
          ) : (
            <Table>
              <TableHead>
                <TableRow>
                  <TableHeader>Code</TableHeader>
                  <TableHeader>Name</TableHeader>
                  <TableHeader>Type</TableHeader>
                  <TableHeader>Phone</TableHeader>
                  <TableHeader>Email</TableHeader>
                  <TableHeader className="text-right">Balance</TableHeader>
                </TableRow>
              </TableHead>
              <TableBody>
                {data.map((customer) => (
                  <TableRow key={customer.CardCode}>
                    <TableCell className="font-mono text-xs">{customer.CardCode}</TableCell>
                    <TableCell className="font-medium">{customer.CardName}</TableCell>
                    <TableCell>
                      <Badge variant={customer.CardType === 'cCustomer' ? 'primary' : 'default'}>
                        {customer.CardType === 'cCustomer' ? 'Customer' : customer.CardType}
                      </Badge>
                    </TableCell>
                    <TableCell>{customer.Phone1 || '-'}</TableCell>
                    <TableCell>{customer.EmailAddress || '-'}</TableCell>
                    <TableCell className="text-right">{formatCurrency(customer.Balance)}</TableCell>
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
