import type { ShopifyMoney } from './shopify/types';

export function formatMoney(money: ShopifyMoney): string;
export function formatMoney(amount: number, currencyCode: string): string;
export function formatMoney(moneyOrAmount: ShopifyMoney | number, currencyCode?: string): string {
  let amount: number;
  let currency: string;

  if (typeof moneyOrAmount === 'number') {
    amount = moneyOrAmount;
    currency = currencyCode || 'USD';
  } else {
    amount = parseFloat(moneyOrAmount.amount);
    currency = moneyOrAmount.currencyCode;
  }
  
  // Format with currency symbol
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
  
  return formatter.format(amount);
}

export function formatPrice(amount: string, currencyCode: string = 'USD'): string {
  return formatMoney({ amount, currencyCode });
}
