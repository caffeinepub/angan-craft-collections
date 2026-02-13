import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import type { ProductFilters } from '../../hooks/useShopifyProducts';

interface FiltersBarProps {
  filters: ProductFilters;
  onFiltersChange: (filters: ProductFilters) => void;
}

export default function FiltersBar({ filters, onFiltersChange }: FiltersBarProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-8 pb-6 border-b border-border">
      {/* Collection Filter */}
      <Select
        value={filters.collection || 'all'}
        onValueChange={(value) =>
          onFiltersChange({
            ...filters,
            collection: value === 'all' ? undefined : (value as ProductFilters['collection']),
          })
        }
      >
        <SelectTrigger className="w-full sm:w-[180px]">
          <SelectValue placeholder="Collection" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Collections</SelectItem>
          <SelectItem value="3d">3D Collection</SelectItem>
          <SelectItem value="5d">5D Collection</SelectItem>
          <SelectItem value="7d">7D Collection</SelectItem>
          <SelectItem value="signature">Signature</SelectItem>
        </SelectContent>
      </Select>

      {/* Sort */}
      <Select
        value={filters.sortKey || 'CREATED_AT'}
        onValueChange={(value) =>
          onFiltersChange({
            ...filters,
            sortKey: value as ProductFilters['sortKey'],
          })
        }
      >
        <SelectTrigger className="w-full sm:w-[180px]">
          <SelectValue placeholder="Sort by" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="CREATED_AT">Newest</SelectItem>
          <SelectItem value="PRICE">Price</SelectItem>
          <SelectItem value="BEST_SELLING">Best Selling</SelectItem>
          <SelectItem value="TITLE">Name</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
