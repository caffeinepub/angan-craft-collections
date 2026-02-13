import { useNavigate } from '@tanstack/react-router';
import { useCart } from '../hooks/useCart';
import { Button } from '../components/ui/button';
import { formatPrice } from '../lib/money';
import { Trash2, Loader2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { redirectToCheckout } from '../lib/shopify/checkout';
import { useState } from 'react';

export default function CartPage() {
  const navigate = useNavigate();
  const { items, updateQuantity, removeItem, total, itemCount } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    setCheckoutError(null);
    
    try {
      await redirectToCheckout(
        items.map((item) => ({
          variantId: item.variantId,
          quantity: item.quantity,
        }))
      );
    } catch (error) {
      console.error('Checkout error:', error);
      setCheckoutError('Failed to proceed to checkout. Please try again.');
      setIsCheckingOut(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-3xl font-serif font-medium mb-4">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-8">Discover our collection of luxury bedwear.</p>
        <Button onClick={() => navigate({ to: '/products' })}>Continue Shopping</Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl md:text-4xl font-serif font-medium mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {items.map((item) => (
            <div key={item.variantId} className="flex gap-6 pb-6 border-b border-border">
              {/* Image */}
              <div className="w-24 h-24 shrink-0 rounded-sm overflow-hidden bg-muted">
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <h3 className="font-medium mb-1">{item.title}</h3>
                <p className="text-sm font-medium">{formatPrice(item.price.amount, item.price.currencyCode)}</p>
              </div>

              {/* Quantity & Remove */}
              <div className="flex flex-col items-end gap-4">
                <Select
                  value={item.quantity.toString()}
                  onValueChange={(v) => updateQuantity(item.variantId, parseInt(v))}
                >
                  <SelectTrigger className="w-20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <SelectItem key={num} value={num.toString()}>
                        {num}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeItem(item.variantId)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-muted/20 p-6 rounded-sm sticky top-24">
            <h2 className="text-xl font-serif font-medium mb-6">Order Summary</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Items ({itemCount})</span>
                <span>{formatPrice(total.toString(), 'INR')}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span>Calculated at checkout</span>
              </div>
            </div>

            <div className="border-t border-border pt-4 mb-6">
              <div className="flex justify-between text-lg font-medium">
                <span>Total</span>
                <span>{formatPrice(total.toString(), 'INR')}</span>
              </div>
            </div>

            <Button
              size="lg"
              className="w-full mb-4"
              onClick={handleCheckout}
              disabled={isCheckingOut}
            >
              {isCheckingOut ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                'Proceed to Checkout'
              )}
            </Button>

            {checkoutError && (
              <p className="text-sm text-destructive text-center">{checkoutError}</p>
            )}

            <Button
              variant="outline"
              className="w-full"
              onClick={() => navigate({ to: '/products' })}
            >
              Continue Shopping
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
