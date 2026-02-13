import { useState, useEffect } from 'react';
import type { ShopifyMoney } from '../lib/shopify/types';

export interface CartItem {
  variantId: string;
  title: string;
  price: ShopifyMoney;
  quantity: number;
  image?: string;
}

const CART_STORAGE_KEY = 'angan-cart';

function loadCartFromStorage(): CartItem[] {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveCartToStorage(items: CartItem[]): void {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error('Failed to save cart:', error);
  }
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(loadCartFromStorage);

  useEffect(() => {
    saveCartToStorage(items);
  }, [items]);

  const addItem = (item: CartItem) => {
    setItems((current) => {
      const existingIndex = current.findIndex((i) => i.variantId === item.variantId);
      
      if (existingIndex >= 0) {
        const updated = [...current];
        updated[existingIndex].quantity += item.quantity;
        return updated;
      }
      
      return [...current, item];
    });
  };

  const updateQuantity = (variantId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(variantId);
      return;
    }
    
    setItems((current) =>
      current.map((item) =>
        item.variantId === variantId ? { ...item, quantity } : item
      )
    );
  };

  const removeItem = (variantId: string) => {
    setItems((current) => current.filter((item) => item.variantId !== variantId));
  };

  const clearCart = () => {
    setItems([]);
  };

  const total = items.reduce((sum, item) => {
    return sum + parseFloat(item.price.amount) * item.quantity;
  }, 0);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    items,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    total,
    itemCount,
  };
}
