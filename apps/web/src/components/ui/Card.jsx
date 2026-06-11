import { cn } from '@/lib/utils';

export function Card({ children, className, ...props }) {
  return (
    <div className={cn('bg-white rounded-lg shadow-sm border border-gray-200', className)} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className }) {
  return <div className={cn('px-4 py-3 border-b border-gray-100', className)}>{children}</div>;
}

export function CardTitle({ children, className }) {
  return <h3 className={cn('text-lg font-semibold text-gray-900', className)}>{children}</h3>;
}

export function CardContent({ children, className }) {
  return <div className={cn('p-4', className)}>{children}</div>;
}

export function CardFooter({ children, className }) {
  return <div className={cn('px-4 py-3 border-t border-gray-100', className)}>{children}</div>;
}
