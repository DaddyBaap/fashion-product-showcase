
import React from 'react';

interface Product {
  id: number;
  images: string[];
  brandName: string;
  productName: string;
  mrp: number;
  discountedPrice: number;
}

interface ProductInfoProps {
  product: Product;
}

const ProductInfo: React.FC<ProductInfoProps> = ({ product }) => {
  const hasDiscount = product.discountedPrice < product.mrp;

  return (
    <div className="p-3">
      <h3 className="font-bold text-gray-900 text-sm mb-1">
        {product.brandName}
      </h3>
      <p className="text-gray-600 text-xs mb-2 whitespace-nowrap overflow-hidden text-ellipsis">
        {product.productName}
      </p>
      <div className="flex items-center space-x-2">
        <span className="font-bold text-gray-900 text-sm">
          ₹{product.discountedPrice.toLocaleString()}
        </span>
        {hasDiscount && (
          <span className="text-gray-500 text-xs line-through">
            ₹{product.mrp.toLocaleString()}
          </span>
        )}
      </div>
    </div>
  );
};

export default ProductInfo;
