import { useQuery } from '@tanstack/react-query';
import { shopifyFetch, PRODUCT_QUERY } from '../lib/shopify/client';
import type { ProductResponse, ShopifyProduct } from '../lib/shopify/types';
import { QUERY_KEYS } from '../lib/queryKeys';

export function useShopifyProduct(handle: string) {
  return useQuery<ShopifyProduct>({
    queryKey: QUERY_KEYS.product(handle),
    queryFn: async () => {
      const response = await shopifyFetch<ProductResponse>(PRODUCT_QUERY, {
        handle,
      });

      if (!response.product) {
        throw new Error('Product not found');
      }

      return response.product;
    },
    enabled: !!handle,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
