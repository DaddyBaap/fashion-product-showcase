
import React from 'react';
import ProductCard from './ProductCard';

interface Product {
  id: number;
  images: string[];
  brandName: string;
  productName: string;
  mrp: number;
  discountedPrice: number;
}

interface ProductGridProps {
  products: Product[];
}

const ProductGrid: React.FC<ProductGridProps> = ({ products }) => {
  return (
    <div className="px-4 py-6">
      <div className="grid grid-cols-2 gap-4 max-w-6xl mx-auto">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
