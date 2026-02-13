import { shopifyFetch, CREATE_CHECKOUT_MUTATION } from './client';
import type { CheckoutLineItem } from './types';

interface CheckoutCreateResponse {
  checkoutCreate: {
    checkout: {
      id: string;
      webUrl: string;
    };
    checkoutUserErrors: Array<{
      message: string;
      field: string[];
    }>;
  };
}

export async function createCheckout(lineItems: CheckoutLineItem[]): Promise<string> {
  try {
    const response = await shopifyFetch<CheckoutCreateResponse>(CREATE_CHECKOUT_MUTATION, {
      input: {
        lineItems,
      },
    });

    if (response.checkoutCreate.checkoutUserErrors.length > 0) {
      throw new Error(response.checkoutCreate.checkoutUserErrors[0].message);
    }

    return response.checkoutCreate.checkout.webUrl;
  } catch (error) {
    console.error('Checkout creation error:', error);
    throw new Error('Failed to create checkout. Please try again.');
  }
}

export async function redirectToCheckout(lineItems: CheckoutLineItem[]): Promise<void> {
  const checkoutUrl = await createCheckout(lineItems);
  window.location.href = checkoutUrl;
}
