
// Mock implementation of gRPC-web client until real proto files are generated
// This follows the same interface as the actual gRPC-web generated code

class MockCustomerAddress {
  private latitude: number = 0;
  private longitude: number = 0;

  setLatitude(lat: number) {
    this.latitude = lat;
  }

  setLongitude(lng: number) {
    this.longitude = lng;
  }
}

class MockRequestHeader {
  private customerAddress: MockCustomerAddress | null = null;

  setCustomerAddress(address: MockCustomerAddress) {
    this.customerAddress = address;
  }
}

class MockGetProductRequest {
  private header: MockRequestHeader | null = null;

  setHeader(header: MockRequestHeader) {
    this.header = header;
  }
}

class MockProductVariant {
  private imageUrl: string;
  private name: string;
  private mrpMicros: number;

  constructor(imageUrl: string, name: string, mrpMicros: number) {
    this.imageUrl = imageUrl;
    this.name = name;
    this.mrpMicros = mrpMicros;
  }

  getImageUrl() {
    return this.imageUrl;
  }

  getName() {
    return this.name;
  }

  getMrpMicros() {
    return this.mrpMicros;
  }
}

class MockMinDiscountedPriceProductVariant {
  private productVariant: MockProductVariant;
  private discountedPriceMicros: number;

  constructor(productVariant: MockProductVariant, discountedPriceMicros: number) {
    this.productVariant = productVariant;
    this.discountedPriceMicros = discountedPriceMicros;
  }

  getProductVariant() {
    return this.productVariant;
  }

  getDiscountedPriceMicros() {
    return this.discountedPriceMicros;
  }
}

class MockPrimaryKey {
  private productId: number;

  constructor(productId: number) {
    this.productId = productId;
  }

  getProductId() {
    return this.productId;
  }
}

class MockProduct {
  private primaryKey: MockPrimaryKey;
  private brandName: string;
  private minDiscountedPriceProductVariant: MockMinDiscountedPriceProductVariant;

  constructor(id: number, brandName: string, productName: string, imageUrl: string, mrp: number, discountedPrice: number) {
    this.primaryKey = new MockPrimaryKey(id);
    this.brandName = brandName;
    const variant = new MockProductVariant(imageUrl, productName, mrp * 1000000);
    this.minDiscountedPriceProductVariant = new MockMinDiscountedPriceProductVariant(variant, discountedPrice * 1000000);
  }

  getPrimaryKey() {
    return this.primaryKey;
  }

  getBrandName() {
    return this.brandName;
  }

  getMinDiscountedPriceProductVariant() {
    return this.minDiscountedPriceProductVariant;
  }
}

class MockGetProductResponse {
  private productsList: MockProduct[];

  constructor(products: MockProduct[]) {
    this.productsList = products;
  }

  getProductsList() {
    return this.productsList;
  }
}

class MockStream {
  private listeners: { [key: string]: Function[] } = {};

  on(event: string, callback: Function) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);

    // Simulate streaming data
    if (event === 'data') {
      setTimeout(() => {
        // Mock product data
        const mockProducts = [
          new MockProduct(1, "Zara", "Floral Summer Dress", "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400", 2999, 1999),
          new MockProduct(2, "H&M", "Casual White Shirt", "https://images.unsplash.com/photo-1564257577-7cfe5c9e1723?w=400", 1499, 999),
          new MockProduct(3, "Forever 21", "Denim Jacket", "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400", 3499, 2799),
          new MockProduct(4, "Mango", "Black Trousers", "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400", 2799, 2199),
          new MockProduct(5, "Uniqlo", "Cotton T-Shirt", "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400", 799, 599),
          new MockProduct(6, "Nike", "Sports Sneakers", "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", 8999, 7199)
        ];

        const response = new MockGetProductResponse(mockProducts);
        callback(response);

        // Simulate end event
        setTimeout(() => {
          this.listeners['end']?.forEach(cb => cb());
        }, 100);
      }, 1000);
    }
  }
}

export class MockProductServiceClient {
  constructor(host: string) {
    console.log(`Mock gRPC client initialized for host: ${host}`);
  }

  getProduct(request: MockGetProductRequest) {
    console.log('Mock getProduct called');
    return new MockStream();
  }
}

// Export the mock classes to match the expected gRPC interface
export const ProductServiceClient = MockProductServiceClient;
export const GetProductRequest = MockGetProductRequest;
export const CustomerAddress = MockCustomerAddress;
export const RequestHeader = MockRequestHeader;
