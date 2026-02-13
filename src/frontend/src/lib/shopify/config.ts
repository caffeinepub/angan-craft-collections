// Shopify Storefront API configuration
export interface ShopifyConfig {
  domain: string;
  accessToken: string;
  apiVersion: string;
}

// Get Shopify configuration from environment or defaults
export function getShopifyConfig(): ShopifyConfig {
  const domain = import.meta.env.VITE_SHOPIFY_DOMAIN || '';
  const accessToken = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN || '';
  const apiVersion = import.meta.env.VITE_SHOPIFY_API_VERSION || '2024-01';

  if (!domain || !accessToken) {
    console.warn(
      'Shopify configuration missing. Set VITE_SHOPIFY_DOMAIN and VITE_SHOPIFY_STOREFRONT_TOKEN environment variables.'
    );
  }

  return {
    domain,
    accessToken,
    apiVersion,
  };
}

export const SHOPIFY_CONFIG = getShopifyConfig();

export function getStorefrontApiUrl(): string {
  return `https://${SHOPIFY_CONFIG.domain}/api/${SHOPIFY_CONFIG.apiVersion}/graphql.json`;
}
