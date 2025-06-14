
import React from 'react';
import ImageCarousel from './ImageCarousel';
import WishlistButton from './WishlistButton';
import ProductInfo from './ProductInfo';

interface ColorVariant {
  color: string;
  image: string;
}

interface Product {
  id: number;
  images: string[];
  colorVariants: ColorVariant[];
  brandName: string;
  productName: string;
  mrp: number;
  discountedPrice: number;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200">
      <div className="relative">
        <ImageCarousel images={product.colorVariants.map(variant => variant.image)} />
        <WishlistButton />
      </div>
      <ProductInfo product={product} />
    </div>
  );
};

export default ProductCard;
