import { useB1Query } from '@/hooks/useB1Query';
import { api } from '@/lib/b1Client';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Table, TableHead, TableBody, TableRow, TableHeader, TableCell } from '@/components/ui/Table';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatCurrency } from '@/lib/utils';
import { AlertCircle, Users, TrendingUp } from 'lucide-react';

export function Reports() {
  const {
    data: topCustomers,
    isLoading: customersLoading,
    isError: customersError,
    error: customersErrorMsg,
  } = useB1Query({
    queryKey: ['reports', 'top-customers'],
    queryFn: () => api.reports.topCustomers(10),
  });

  const {
    data: salesPeople,
    isLoading: salesLoading,
    isError: salesError,
    error: salesErrorMsg,
  } = useB1Query({
    queryKey: ['reports', 'sales-by-salesperson'],
    queryFn: () => {
      const endDate = new Date().toISOString().split('T')[0];
      const startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
        .toISOString()
        .split('T')[0];
      return api.reports.salesBySalesperson(startDate, endDate);
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
        <p className="text-sm text-gray-500 mt-1">Sales performance and customer insights</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            <CardTitle>Top Customers</CardTitle>
          </CardHeader>
          <CardContent>
            {customersLoading ? (
              <Skeleton className="h-64" />
            ) : customersError ? (
              <div className="p-6 text-center text-red-700">
                <AlertCircle className="mx-auto mb-3 h-8 w-8" />
                <p className="font-semibold">Unable to load top customers</p>
                <p className="text-sm text-red-600">{customersErrorMsg?.message || 'Please refresh the page.'}</p>
              </div>
            ) : !topCustomers?.length ? (
              <div className="p-6 text-center text-gray-600">
                <p className="font-semibold">No customer data available</p>
                <p className="text-sm text-gray-500">There are no top customers for the selected range.</p>
              </div>
            ) : (
              <Table>
                <TableHead>
                  <TableRow>
                    <TableHeader>Customer</TableHeader>
                    <TableHeader className="text-right">Balance</TableHeader>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {topCustomers.map((customer) => (
                    <TableRow key={customer.CardCode}>
                      <TableCell>{customer.CardName || customer.CardCode}</TableCell>
                      <TableCell className="text-right">{formatCurrency(customer.Balance)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <CardTitle>Sales by Salesperson</CardTitle>
          </CardHeader>
          <CardContent>
            {salesLoading ? (
              <Skeleton className="h-64" />
            ) : salesError ? (
              <div className="p-6 text-center text-red-700">
                <AlertCircle className="mx-auto mb-3 h-8 w-8" />
                <p className="font-semibold">Unable to load salesperson sales</p>
                <p className="text-sm text-red-600">{salesErrorMsg?.message || 'Please refresh the page.'}</p>
              </div>
            ) : !salesPeople?.length ? (
              <div className="p-6 text-center text-gray-600">
                <p className="font-semibold">No sales data available</p>
                <p className="text-sm text-gray-500">There are no closed invoices for the last 30 days.</p>
              </div>
            ) : (
              <Table>
                <TableHead>
                  <TableRow>
                    <TableHeader>Salesperson</TableHeader>
                    <TableHeader className="text-right">Total Sales</TableHeader>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {salesPeople.map((person, index) => (
                    <TableRow key={`${person.SalesPersonCode}-${index}`}>
                      <TableCell>{person.SalesPersonCode || 'Unknown'}</TableCell>
                      <TableCell className="text-right">{formatCurrency(person.DocTotal)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
