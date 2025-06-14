
import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import NavigationBar from '../components/NavigationBar';
import FilterBar from '../components/FilterBar';
import ProductGrid from '../components/ProductGrid';
import { ProductServiceClient } from '../proto/api/common/proto/productservice/product_service_grpc_web_pb';
import { 
  GetProductRequest, 
  GetProductResponse 
} from '../proto/api/common/proto/productservice/product_service_pb';
import { RequestHeader } from '../proto/api/common/proto/header_pb';
import { Address } from '../proto/api/common/proto/address_pb';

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
      console.log('Starting gRPC product fetch...');

      // Initialize the gRPC-web client
      const client = new ProductServiceClient('https://grpcweb-851631422269.asia-south2.run.app:443');

      // Create the request with customer address
      const customerAddress = new Address();
      customerAddress.setLatitude(28.7041);
      customerAddress.setLongitude(77.1025);

      const header = new RequestHeader();
      header.setCustomerAddress(customerAddress);

      const request = new GetProductRequest();
      request.setHeader(header);

      // Make the gRPC call
      const stream = client.getProduct(request);

      // Handle streaming response
      stream.on('data', (response: GetProductResponse) => {
        console.log('Received gRPC response:', response);
        const grpcProducts = response.getProductsList();
        
        // Transform each product according to the mapping rules
        const transformedProducts = grpcProducts.map((product) => {
          const primaryKey = product.getPrimaryKey();
          const minDiscountedVariant = product.getMinDiscountedPriceProductVariant();
          const productVariant = minDiscountedVariant?.getProductVariant();
          
          return {
            id: primaryKey?.getProductId() || 0,
            images: [productVariant?.getImageUrl() || ''],
            brandName: product.getBrandName(),
            productName: productVariant?.getName() || '',
            mrp: (productVariant?.getMrpMicros() || 0) / 1000000,
            discountedPrice: (minDiscountedVariant?.getDiscountedPriceMicros() || 0) / 1000000
          };
        });

        console.log('Transformed products:', transformedProducts);
        // Append new products to existing products state
        setProducts(prevProducts => [...prevProducts, ...transformedProducts]);
      });

      stream.on('end', () => {
        setIsLoading(false);
        console.log('gRPC stream ended successfully');
      });

      stream.on('error', (error: any) => {
        setIsLoading(false);
        console.error('gRPC stream error:', error);
      });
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
