import { useQuery } from '@tanstack/react-query';
import { getProducts, getCollectionProducts } from '../lib/shopify/client';
import { QUERY_KEYS } from '../lib/queryKeys';
import type { ShopifyProduct } from '../lib/shopify/types';

export interface ProductFilters {
  sortKey?: 'CREATED_AT' | 'PRICE' | 'BEST_SELLING' | 'TITLE';
  reverse?: boolean;
  collection?: '3d' | '5d' | '7d' | 'signature' | 'pillow-covers' | 'new-arrivals' | 'best-sellers' | 'trending' | 'royal' | 'modern-luxury' | 'premium-7d';
  query?: string;
}

export function useShopifyProducts(options?: ProductFilters) {
  const { sortKey, reverse, collection, query } = options || {};

  return useQuery<ShopifyProduct[]>({
    queryKey: [QUERY_KEYS.products, { sortKey, reverse, collection, query }] as const,
    queryFn: async () => {
      if (collection) {
        return getCollectionProducts({
          handle: collection,
          sortKey: sortKey as any,
          reverse,
        });
      }
      return getProducts({
        sortKey,
        reverse,
        query,
      });
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
