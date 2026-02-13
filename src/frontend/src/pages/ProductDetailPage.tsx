import { useParams, useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import { useShopifyProduct } from '../hooks/useShopifyProduct';
import { useCart } from '../hooks/useCart';
import { Button } from '../components/ui/button';
import { Minus, Plus, ArrowLeft, AlertCircle } from 'lucide-react';
import ResponsiveImage from '../components/media/ResponsiveImage';
import { formatMoney } from '../lib/money';
import { createCheckout } from '../lib/shopify/checkout';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';
import ErrorState from '../components/common/ErrorState';
import { BRAND_COPY } from '../lib/copy';
import TrustValueBlocks from '../components/common/TrustValueBlocks';

export default function ProductDetailPage() {
  const { handle } = useParams({ from: '/products/$handle' });
  const navigate = useNavigate();
  const { data: product, isLoading, error } = useShopifyProduct(handle);
  const { addItem } = useCart();

  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isBuyingNow, setIsBuyingNow] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded w-1/4 mb-8" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="aspect-square bg-muted rounded-sm" />
            <div className="space-y-4">
              <div className="h-12 bg-muted rounded w-3/4" />
              <div className="h-6 bg-muted rounded w-1/4" />
              <div className="h-24 bg-muted rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <ErrorState
          title="Product not found"
          message="We couldn't find the product you're looking for."
          onRetry={() => navigate({ to: '/products' })}
        />
      </div>
    );
  }

  const selectedVariant = product.variants.edges.find(
    (v) => v.node.id === selectedVariantId
  )?.node || product.variants.edges[0]?.node;

  if (!selectedVariantId && selectedVariant) {
    setSelectedVariantId(selectedVariant.id);
  }

  const isAvailable = selectedVariant?.availableForSale;
  const isLowStock = selectedVariant?.quantityAvailable && selectedVariant.quantityAvailable > 0 && selectedVariant.quantityAvailable <= 5;

  const handleAddToCart = async () => {
    if (!selectedVariant || !isAvailable) return;

    setIsAddingToCart(true);
    try {
      addItem({
        variantId: selectedVariant.id,
        title: product.title,
        price: selectedVariant.priceV2,
        quantity,
        image: product.images.edges[0]?.node.url,
      });
      setTimeout(() => setIsAddingToCart(false), 500);
    } catch (error) {
      console.error('Error adding to cart:', error);
      setIsAddingToCart(false);
    }
  };

  const handleBuyNow = async () => {
    if (!selectedVariant || !isAvailable) return;

    setIsBuyingNow(true);
    try {
      const checkoutUrl = await createCheckout([
        { variantId: selectedVariant.id, quantity },
      ]);
      window.location.href = checkoutUrl;
    } catch (error) {
      console.error('Error creating checkout:', error);
      setIsBuyingNow(false);
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={() => navigate({ to: '/products' })}
        className="mb-8"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Products
      </Button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        {/* Image Gallery */}
        <div>
          <div className="mb-4 rounded-sm overflow-hidden">
            <ResponsiveImage
              src={product.images.edges[currentImageIndex]?.node.url || ''}
              alt={product.images.edges[currentImageIndex]?.node.altText || product.title}
              aspectRatio="1/1"
              priority
            />
          </div>
          {product.images.edges.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {product.images.edges.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`rounded-sm overflow-hidden border-2 transition-luxury-fast ${
                    currentImageIndex === index ? 'border-accent' : 'border-transparent'
                  }`}
                >
                  <ResponsiveImage
                    src={image.node.url}
                    alt={image.node.altText || `${product.title} ${index + 1}`}
                    aspectRatio="1/1"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl md:text-4xl font-serif font-medium mb-4">{product.title}</h1>
          
          <div className="flex items-baseline gap-4 mb-6">
            <p className="text-2xl font-medium">
              {formatMoney(selectedVariant?.priceV2 || product.priceRange.minVariantPrice)}
            </p>
            {selectedVariant?.compareAtPriceV2 && (
              <p className="text-lg text-muted-foreground line-through">
                {formatMoney(selectedVariant.compareAtPriceV2)}
              </p>
            )}
          </div>

          {/* Low Stock Warning */}
          {isLowStock && isAvailable && (
            <div className="flex items-center gap-2 text-sm text-amber-600 mb-4 bg-amber-50 p-3 rounded-sm">
              <AlertCircle className="w-4 h-4" />
              <span>Limited Stock Available - Only {selectedVariant.quantityAvailable} left!</span>
            </div>
          )}

          {/* Premium Features */}
          <div className="mb-6 space-y-2">
            {BRAND_COPY.productFeatures.map((feature, index) => (
              <div key={index} className="flex items-start gap-2">
                <span className="text-accent mt-1">✓</span>
                <p className="text-sm">{feature}</p>
              </div>
            ))}
          </div>

          {/* Variant Selector */}
          {product.variants.edges.length > 1 && (
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Select Option</label>
              <div className="flex flex-wrap gap-2">
                {product.variants.edges.map((variant) => (
                  <button
                    key={variant.node.id}
                    onClick={() => setSelectedVariantId(variant.node.id)}
                    disabled={!variant.node.availableForSale}
                    className={`px-4 py-2 border rounded-sm text-sm transition-luxury-fast ${
                      selectedVariantId === variant.node.id
                        ? 'border-accent bg-accent/10'
                        : 'border-border hover:border-accent'
                    } ${!variant.node.availableForSale ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {variant.node.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Selector */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Quantity</label>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                <Minus className="w-4 h-4" />
              </Button>
              <span className="text-lg font-medium w-12 text-center">{quantity}</span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Button
              onClick={handleAddToCart}
              disabled={!isAvailable || isAddingToCart}
              className="flex-1"
              size="lg"
            >
              {isAddingToCart ? 'Adding...' : isAvailable ? 'Add to Cart' : 'Out of Stock'}
            </Button>
            <Button
              onClick={handleBuyNow}
              disabled={!isAvailable || isBuyingNow}
              variant="outline"
              className="flex-1"
              size="lg"
            >
              {isBuyingNow ? 'Processing...' : 'Buy Now'}
            </Button>
          </div>

          {/* Trust Blocks */}
          <div className="border-t border-border pt-8">
            <TrustValueBlocks />
          </div>
        </div>
      </div>

      {/* Product Details Accordion */}
      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible defaultValue="description">
          <AccordionItem value="description">
            <AccordionTrigger className="text-lg font-serif">Description</AccordionTrigger>
            <AccordionContent>
              <div className="prose prose-sm max-w-none">
                <div className="space-y-2">
                  {BRAND_COPY.productFeatures.map((feature, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      <p>{feature}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="shipping">
            <AccordionTrigger className="text-lg font-serif">Shipping & Returns</AccordionTrigger>
            <AccordionContent>
              <p className="text-sm leading-relaxed">
                Free shipping on orders above ₹999. Easy 7-day return policy. We ensure safe and secure delivery of all products.
              </p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="care">
            <AccordionTrigger className="text-lg font-serif">Care Instructions</AccordionTrigger>
            <AccordionContent>
              <p className="text-sm leading-relaxed">
                Machine wash cold with like colors. Tumble dry low. Do not bleach. Iron on low heat if needed.
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
