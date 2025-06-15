
import { ShopifyProduct } from '../types/shopify';
import { Product } from '../types/product';

export const transformShopifyProduct = (shopifyProduct: ShopifyProduct): Product => {
  const variant = shopifyProduct.variants.edges[0]?.node;
  const images = shopifyProduct.images.edges.map(edge => edge.node.url);
  
  const mrp = variant?.compareAtPrice ? parseFloat(variant.compareAtPrice.amount) : parseFloat(variant?.price.amount || '0');
  const discountedPrice = parseFloat(variant?.price.amount || '0');

  return {
    id: parseInt(shopifyProduct.id.replace('gid://shopify/Product/', '')),
    images: images,
    colorVariants: images.map(url => ({
      color: 'Default',
      image: url
    })),
    brandName: 'Shopify Store',
    productName: shopifyProduct.title,
    mrp: mrp,
    discountedPrice: discountedPrice
  };
};
