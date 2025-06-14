
import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import NavigationBar from '../components/NavigationBar';
import FilterBar from '../components/FilterBar';
import ProductGrid from '../components/ProductGrid';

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
            colorVariants: [
              { color: 'Black', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400' },
              { color: 'White', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400' },
              { color: 'Red', image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400' }
            ],
            brandName: 'Nike',
            productName: 'Air Max 90',
            mrp: 12000,
            discountedPrice: 10000
          },
          {
            id: 2,
            images: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400'],
            colorVariants: [
              { color: 'White', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400' },
              { color: 'Green', image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400' }
            ],
            brandName: 'Adidas',
            productName: 'Stan Smith',
            mrp: 8000,
            discountedPrice: 7000
          },
          {
            id: 3,
            images: ['https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400'],
            colorVariants: [
              { color: 'Blue', image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400' },
              { color: 'Black', image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=400' },
              { color: 'Grey', image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400' }
            ],
            brandName: 'Puma',
            productName: 'Suede Classic',
            mrp: 6000,
            discountedPrice: 5000
          },
          {
            id: 4,
            images: ['https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400'],
            colorVariants: [
              { color: 'Black', image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400' },
              { color: 'White', image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400' }
            ],
            brandName: 'Converse',
            productName: 'Chuck Taylor All Star',
            mrp: 5000,
            discountedPrice: 4500
          },
          {
            id: 5,
            images: ['https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=400'],
            colorVariants: [
              { color: 'Brown', image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=400' },
              { color: 'Black', image: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400' },
              { color: 'White', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400' }
            ],
            brandName: 'Reebok',
            productName: 'Classic Leather',
            mrp: 7500,
            discountedPrice: 6500
          },
          {
            id: 6,
            images: ['https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400'],
            colorVariants: [
              { color: 'Black', image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400' },
              { color: 'Blue', image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=400' }
            ],
            brandName: 'Vans',
            productName: 'Old Skool',
            mrp: 4500,
            discountedPrice: 4200
          },
          {
            id: 7,
            images: ['https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400'],
            colorVariants: [
              { color: 'Grey', image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400' },
              { color: 'Navy', image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400' },
              { color: 'White', image: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400' }
            ],
            brandName: 'New Balance',
            productName: '574 Core',
            mrp: 9000,
            discountedPrice: 7800
          },
          {
            id: 8,
            images: ['https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400'],
            colorVariants: [
              { color: 'Red', image: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400' },
              { color: 'Black', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400' }
            ],
            brandName: 'Jordan',
            productName: 'Air Jordan 1 Low',
            mrp: 15000,
            discountedPrice: 13500
          },
          {
            id: 9,
            images: ['https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400'],
            colorVariants: [
              { color: 'Blue', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400' },
              { color: 'Black', image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=400' }
            ],
            brandName: 'Under Armour',
            productName: 'Charged Assert 9',
            mrp: 6500,
            discountedPrice: 5800
          },
          {
            id: 10,
            images: ['https://images.unsplash.com/photo-1539185441755-769473a23570?w=400'],
            colorVariants: [
              { color: 'Black', image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=400' },
              { color: 'White', image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400' },
              { color: 'Blue', image: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400' }
            ],
            brandName: 'Asics',
            productName: 'Gel-Venture 8',
            mrp: 8500,
            discountedPrice: 7200
          },
          {
            id: 11,
            images: ['https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400'],
            colorVariants: [
              { color: 'White', image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400' },
              { color: 'Pink', image: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400' }
            ],
            brandName: 'Fila',
            productName: 'Disruptor 2',
            mrp: 5500,
            discountedPrice: 4900
          },
          {
            id: 12,
            images: ['https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400'],
            colorVariants: [
              { color: 'White', image: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400' },
              { color: 'Black', image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400' }
            ],
            brandName: 'Skechers',
            productName: 'D\'Lites',
            mrp: 6000,
            discountedPrice: 5400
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
