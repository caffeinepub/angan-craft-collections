import { useState } from 'react';
import { useSearch } from '@tanstack/react-router';
import { useShopifyProducts, type ProductFilters } from '../hooks/useShopifyProducts';
import ProductGrid from '../components/products/ProductGrid';
import FiltersBar from '../components/products/FiltersBar';
import ErrorState from '../components/common/ErrorState';

export default function ProductListPage() {
  const search = useSearch({ strict: false }) as { collection?: string };
  const [filters, setFilters] = useState<ProductFilters>({
    collection: search.collection as ProductFilters['collection'],
    sortKey: 'CREATED_AT',
  });

  const { data: products, isLoading, error, refetch } = useShopifyProducts(filters);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-serif font-medium mb-4">Our Collection</h1>
        <p className="text-muted-foreground">Discover designer bedwear crafted for refined living.</p>
      </div>

      <FiltersBar filters={filters} onFiltersChange={setFilters} />

      {error ? (
        <ErrorState
          message="Failed to load products. Please try again."
          onRetry={() => refetch()}
        />
      ) : (
        <ProductGrid products={products || []} isLoading={isLoading} />
      )}
    </div>
  );
}
