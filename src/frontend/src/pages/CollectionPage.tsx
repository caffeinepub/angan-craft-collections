import { useParams, useNavigate } from '@tanstack/react-router';
import { useShopifyProducts, type ProductFilters } from '../hooks/useShopifyProducts';
import ProductGrid from '../components/products/ProductGrid';
import { Button } from '../components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { BRAND_COPY } from '../lib/copy';
import ErrorState from '../components/common/ErrorState';

export default function CollectionPage() {
  const { handle } = useParams({ from: '/collection/$handle' });
  const navigate = useNavigate();
  const { data: products, isLoading, error } = useShopifyProducts({ 
    collection: handle as ProductFilters['collection']
  });

  const collectionInfo = BRAND_COPY.collections[handle as keyof typeof BRAND_COPY.collections];
  const title = collectionInfo?.title || handle.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  const subtitle = collectionInfo?.subtitle || '';

  if (error) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <ErrorState
          title="Failed to load collection"
          message="We couldn't load the products for this collection. Please try again."
          onRetry={() => window.location.reload()}
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={() => navigate({ to: '/' })}
        className="mb-8"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Home
      </Button>

      {/* Collection Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif font-medium mb-4">{title}</h1>
        {subtitle && (
          <p className="text-lg text-muted-foreground">{subtitle}</p>
        )}
      </div>

      {/* Products Grid */}
      <ProductGrid products={products || []} isLoading={isLoading} />

      {/* Empty State */}
      {!isLoading && products && products.length === 0 && (
        <div className="text-center py-16">
          <p className="text-muted-foreground mb-6">
            No products found in this collection yet.
          </p>
          <Button onClick={() => navigate({ to: '/products' })}>
            Browse All Products
          </Button>
        </div>
      )}
    </div>
  );
}
