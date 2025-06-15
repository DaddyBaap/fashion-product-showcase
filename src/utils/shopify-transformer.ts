
import { ShopifyProduct } from '../types/shopify';
import { Product } from '../types/product';

export const transformShopifyProduct = (shopifyProduct: ShopifyProduct): Product => {
  const images = shopifyProduct.images.edges.map(edge => edge.node.url);
  const variant = shopifyProduct.variants.edges[0]?.node;
  
  const mrp = variant?.compareAtPrice 
    ? parseFloat(variant.compareAtPrice.amount)
    : parseFloat(variant?.price.amount || '0');
  
  const discountedPrice = parseFloat(variant?.price.amount || '0');

  return {
    id: parseInt(shopifyProduct.id.replace('gid://shopify/Product/', '')),
    images,
    colorVariants: [{
      color: variant?.title || 'Default',
      image: images[0] || ''
    }],
    brandName: shopifyProduct.vendor,
    productName: shopifyProduct.title,
    mrp,
    discountedPrice
  };
};
