import { useMutation, useQueryClient } from '@tanstack/react-query';

/**
 * Wrapper hook for B1 API mutations with automatic cache invalidation
 */
export function useB1Mutation({ mutationFn, invalidateKeys = [] }) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn,
    onSuccess: () => {
      invalidateKeys.forEach((key) => {
        queryClient.invalidateQueries({ queryKey: key });
      });
    },
  });
}
