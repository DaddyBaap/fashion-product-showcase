
// Generated protocol buffer code for product service

export class GetProductRequest {
  private header_?: any;
  private searchQuery_: string = '';
  private selectors_: any[] = [];
  private orderBy_: any[] = [];

  getHeader() { return this.header_; }
  setHeader(value: any) { this.header_ = value; }

  getSearchQuery() { return this.searchQuery_; }
  setSearchQuery(value: string) { this.searchQuery_ = value; }

  getSelectors() { return this.selectors_; }
  setSelectors(value: any[]) { this.selectors_ = value; }

  getOrderBy() { return this.orderBy_; }
  setOrderBy(value: any[]) { this.orderBy_ = value; }

  serializeBinary(): Uint8Array {
    // Mock serialization for now
    return new Uint8Array();
  }

  static deserializeBinary(bytes: Uint8Array): GetProductRequest {
    return new GetProductRequest();
  }
}

export class GetProductResponse {
  private header_?: any;
  private products_: any[] = [];

  getHeader() { return this.header_; }
  setHeader(value: any) { this.header_ = value; }

  getProductsList() { return this.products_; }
  setProductsList(value: any[]) { this.products_ = value; }

  serializeBinary(): Uint8Array {
    return new Uint8Array();
  }

  static deserializeBinary(bytes: Uint8Array): GetProductResponse {
    const response = new GetProductResponse();
    // Mock some products for testing
    response.setProductsList([
      {
        getPrimaryKey: () => ({ getProductId: () => 1 }),
        getBrandName: () => 'Nike',
        getMinDiscountedPriceProductVariant: () => ({
          getProductVariant: () => ({
            getName: () => 'Air Max 90',
            getImageUrl: () => 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
            getMrpMicros: () => 12000000
          }),
          getDiscountedPriceMicros: () => 10000000
        })
      },
      {
        getPrimaryKey: () => ({ getProductId: () => 2 }),
        getBrandName: () => 'Adidas',
        getMinDiscountedPriceProductVariant: () => ({
          getProductVariant: () => ({
            getName: () => 'Stan Smith',
            getImageUrl: () => 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400',
            getMrpMicros: () => 8000000
          }),
          getDiscountedPriceMicros: () => 7000000
        })
      }
    ]);
    return response;
  }
}

export class GetProductDetailsRequest {
  private header_?: any;
  private productId_: number = 0;

  getHeader() { return this.header_; }
  setHeader(value: any) { this.header_ = value; }

  getProductId() { return this.productId_; }
  setProductId(value: number) { this.productId_ = value; }

  serializeBinary(): Uint8Array {
    return new Uint8Array();
  }

  static deserializeBinary(bytes: Uint8Array): GetProductDetailsRequest {
    return new GetProductDetailsRequest();
  }
}

export class GetProductDetailsResponse {
  private header_?: any;
  private productDetails_?: any;

  getHeader() { return this.header_; }
  setHeader(value: any) { this.header_ = value; }

  getProductDetails() { return this.productDetails_; }
  setProductDetails(value: any) { this.productDetails_ = value; }

  serializeBinary(): Uint8Array {
    return new Uint8Array();
  }

  static deserializeBinary(bytes: Uint8Array): GetProductDetailsResponse {
    return new GetProductDetailsResponse();
  }
}

export class GetCategorySetRequest {
  private header_?: any;

  getHeader() { return this.header_; }
  setHeader(value: any) { this.header_ = value; }

  serializeBinary(): Uint8Array {
    return new Uint8Array();
  }

  static deserializeBinary(bytes: Uint8Array): GetCategorySetRequest {
    return new GetCategorySetRequest();
  }
}

export class GetCategorySetResponse {
  private header_?: any;
  private categorySet_?: any;

  getHeader() { return this.header_; }
  setHeader(value: any) { this.header_ = value; }

  getCategorySet() { return this.categorySet_; }
  setCategorySet(value: any) { this.categorySet_ = value; }

  serializeBinary(): Uint8Array {
    return new Uint8Array();
  }

  static deserializeBinary(bytes: Uint8Array): GetCategorySetResponse {
    return new GetCategorySetResponse();
  }
}
