
import { ShopifyProduct } from '../types/shopify';
import { Product, ColorVariant } from '../types/product';

export const transformShopifyProduct = (shopifyProduct: ShopifyProduct): Product => {
  const images = shopifyProduct.images.edges.map(edge => edge.node.url);
  const variants = shopifyProduct.variants.edges.map(edge => edge.node);
  
  // Get the first variant for pricing
  const firstVariant = variants[0];
  const mrp = firstVariant?.compareAtPrice 
    ? parseFloat(firstVariant.compareAtPrice.amount)
    : parseFloat(firstVariant?.price.amount || '0');
  const discountedPrice = parseFloat(firstVariant?.price.amount || '0');

  // Create color variants from product variants
  const colorVariants: ColorVariant[] = variants
    .filter(variant => variant.image && variant.selectedOptions.some(option => 
      option.name.toLowerCase().includes('color') || option.name.toLowerCase().includes('colour')
    ))
    .map(variant => {
      const colorOption = variant.selectedOptions.find(option => 
        option.name.toLowerCase().includes('color') || option.name.toLowerCase().includes('colour')
      );
      return {
        color: colorOption?.value || 'Default',
        image: variant.image?.url || images[0] || ''
      };
    });

  // If no color variants found, create one from the first image
  if (colorVariants.length === 0 && images.length > 0) {
    colorVariants.push({
      color: 'Default',
      image: images[0]
    });
  }

  return {
    id: parseInt(shopifyProduct.id.replace('gid://shopify/Product/', '')),
    images,
    colorVariants,
    brandName: shopifyProduct.vendor,
    productName: shopifyProduct.title,
    mrp,
    discountedPrice
  };
};
