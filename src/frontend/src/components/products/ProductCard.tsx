import { Link } from '@tanstack/react-router';
import type { ShopifyProduct } from '../../lib/shopify/types';
import ResponsiveImage from '../media/ResponsiveImage';
import { formatMoney } from '../../lib/money';

interface ProductCardProps {
  product: ShopifyProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  const price = product.priceRange.minVariantPrice;
  const image = product.images.edges[0]?.node;

  return (
    <Link
      to="/products/$handle"
      params={{ handle: product.handle }}
      className="group block"
    >
      <div className="hover-zoom rounded-sm overflow-hidden mb-4">
        <ResponsiveImage
          src={image?.url || ''}
          alt={image?.altText || product.title}
          aspectRatio="1/1"
        />
      </div>
      <h3 className="text-base font-serif font-medium mb-2 group-hover:text-accent transition-luxury-fast line-clamp-2">
        {product.title}
      </h3>
      <p className="text-sm font-light">
        {formatMoney(price)}
      </p>
    </Link>
  );
}
