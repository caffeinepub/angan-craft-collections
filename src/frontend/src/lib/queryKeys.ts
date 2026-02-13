// Centralized React Query keys for consistent caching
export const QUERY_KEYS = {
  products: 'products',
  product: (handle: string) => ['product', handle] as const,
  cart: ['cart'] as const,
  contactSubmissions: ['contactSubmissions'] as const,
};

// Legacy export for backwards compatibility
export const queryKeys = QUERY_KEYS;
