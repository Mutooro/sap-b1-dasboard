import { useQuery } from '@tanstack/react-query';

/**
 * Standard wrapper for B1 API queries.
 * - retry: 1 — avoids 30s × 3 hangs on SAP errors
 * - staleTime: 30s — reduces redundant refetches
 * - onError is handled globally via b1Client (401 → redirect)
 */
export function useB1Query({ queryKey, queryFn, options = {} }) {
  return useQuery({
    queryKey,
    queryFn,
    staleTime: 30 * 1000,
    retry: 1,
    retryDelay: 2000,
    ...options,
  });
}
