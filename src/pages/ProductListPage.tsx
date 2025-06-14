
import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import NavigationBar from '../components/NavigationBar';
import FilterBar from '../components/FilterBar';
import ProductGrid from '../components/ProductGrid';

interface Product {
  id: number;
  images: string[];
  brandName: string;
  productName: string;
  mrp: number;
  discountedPrice: number;
}

const ProductListPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchProducts = () => {
      setIsLoading(true);
      console.log('Loading mock products...');

      // Simulate API delay
      setTimeout(() => {
        const mockProducts: Product[] = [
          {
            id: 1,
            images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400'],
            brandName: 'Nike',
            productName: 'Air Max 90',
            mrp: 12000,
            discountedPrice: 10000
          },
          {
            id: 2,
            images: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400'],
            brandName: 'Adidas',
            productName: 'Stan Smith',
            mrp: 8000,
            discountedPrice: 7000
          },
          {
            id: 3,
            images: ['https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400'],
            brandName: 'Puma',
            productName: 'Suede Classic',
            mrp: 6000,
            discountedPrice: 5000
          },
          {
            id: 4,
            images: ['https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400'],
            brandName: 'Converse',
            productName: 'Chuck Taylor All Star',
            mrp: 5000,
            discountedPrice: 4500
          }
        ];

        setProducts(mockProducts);
        setIsLoading(false);
        console.log('Mock products loaded successfully');
      }, 1000);
    };

    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <NavigationBar />
      <FilterBar />
      <ProductGrid products={products} isLoading={isLoading} />
    </div>
  );
};

export default ProductListPage;
