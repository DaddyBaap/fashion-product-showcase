
import React, { useState, useEffect } from 'react';
import { grpc } from 'grpc-web';
import Header from '../components/Header';
import NavigationBar from '../components/NavigationBar';
import FilterBar from '../components/FilterBar';
import ProductGrid from '../components/ProductGrid';

// Assuming these are generated from the proto files
// You'll need to replace these imports with your actual generated files
declare const ProductServiceClient: any;
declare const GetProductRequest: any;
declare const CustomerAddress: any;
declare const RequestHeader: any;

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

      // Initialize the gRPC-web client
      const client = new ProductServiceClient('https://grpcweb-851631422269.asia-south2.run.app:443');

      // Create the request with customer address
      const customerAddress = new CustomerAddress();
      customerAddress.setLatitude(28.7041);
      customerAddress.setLongitude(77.1025);

      const header = new RequestHeader();
      header.setCustomerAddress(customerAddress);

      const request = new GetProductRequest();
      request.setHeader(header);

      // Make the gRPC call
      const stream = client.getProduct(request);

      // Handle streaming response
      stream.on('data', (response: any) => {
        const grpcProducts = response.getProductsList();
        
        // Transform each product according to the mapping rules
        const transformedProducts = grpcProducts.map((product: any) => ({
          id: product.getPrimaryKey().getProductId(),
          images: [product.getMinDiscountedPriceProductVariant().getProductVariant().getImageUrl()],
          brandName: product.getBrandName(),
          productName: product.getMinDiscountedPriceProductVariant().getProductVariant().getName(),
          mrp: product.getMinDiscountedPriceProductVariant().getProductVariant().getMrpMicros() / 1000000,
          discountedPrice: product.getMinDiscountedPriceProductVariant().getDiscountedPriceMicros() / 1000000
        }));

        // Append new products to existing products state
        setProducts(prevProducts => [...prevProducts, ...transformedProducts]);
      });

      stream.on('end', () => {
        setIsLoading(false);
        console.log('Stream ended successfully');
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
