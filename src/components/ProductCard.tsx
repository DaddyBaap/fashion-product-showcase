
import React from 'react';
import { useNavigate } from 'react-router-dom';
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
  const navigate = useNavigate();
  
  // Safely extract images from color variants with fallback
  const carouselImages = product.colorVariants && product.colorVariants.length > 0 
    ? product.colorVariants.map(variant => variant.image)
    : product.images || [];

  const handleProductClick = () => {
    // Navigate to both possible routes - this supports both /product/:id and /:product_id
    navigate(`/${product.id}`);
  };

  return (
    <div 
      className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200 cursor-pointer"
      onClick={handleProductClick}
    >
      <div className="relative">
        <ImageCarousel images={carouselImages} autoPlay={false} />
        <div onClick={(e) => e.stopPropagation()}>
          <WishlistButton />
        </div>
      </div>
      <ProductInfo product={product} />
    </div>
  );
};

export default ProductCard;
