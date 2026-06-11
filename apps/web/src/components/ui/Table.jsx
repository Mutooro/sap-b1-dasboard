import { cn } from '@/lib/utils';

export function Table({ children, className }) {
  return (
    <div className="overflow-x-auto">
      <table className={cn('min-w-full divide-y divide-gray-200', className)}>{children}</table>
    </div>
  );
}

export function TableHead({ children, className }) {
  return <thead className={cn('bg-gray-50', className)}>{children}</thead>;
}

export function TableBody({ children, className }) {
  return <tbody className={cn('divide-y divide-gray-200 bg-white', className)}>{children}</tbody>;
}

export function TableRow({ children, className, ...props }) {
  return <tr className={cn('hover:bg-gray-50', className)} {...props}>{children}</tr>;
}

export function TableHeader({ children, className }) {
  return (
    <th className={cn('px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider', className)}>
      {children}
    </th>
  );
}

export function TableCell({ children, className }) {
  return <td className={cn('px-4 py-3 text-sm text-gray-900', className)}>{children}</td>;
}
