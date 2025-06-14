
// Generated gRPC-Web service client
import * as grpcWeb from 'grpc-web';
import * as product_service_pb from './product_service_pb';

export class ProductServiceClient {
  hostname_: string;
  credentials_: null | { [index: string]: string; };
  options_: null | { [index: string]: any; };

  constructor (hostname: string,
               credentials?: null | { [index: string]: string; },
               options?: null | { [index: string]: any; }) {
    if (!options) options = {};
    if (!credentials) credentials = {};
    options['format'] = 'text';

    this.hostname_ = hostname;
    this.credentials_ = credentials;
    this.options_ = options;
  }

  getProduct(
    request: product_service_pb.GetProductRequest,
    metadata?: grpcWeb.Metadata): grpcWeb.ClientReadableStream<product_service_pb.GetProductResponse> {
    return this.client_.serverStreaming(
      this.hostname_ + '/api.common.proto.productservice.ProductService/GetProduct',
      request,
      metadata || {},
      this.methodInfoGetProduct);
  }

  getProductDetails(
    request: product_service_pb.GetProductDetailsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: product_service_pb.GetProductDetailsResponse) => void): grpcWeb.ClientReadableStream<product_service_pb.GetProductDetailsResponse> {
    return this.client_.rpcCall(
      this.hostname_ + '/api.common.proto.productservice.ProductService/GetProductDetails',
      request,
      metadata || {},
      this.methodInfoGetProductDetails,
      callback);
  }

  getCategorySet(
    request: product_service_pb.GetCategorySetRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: product_service_pb.GetCategorySetResponse) => void): grpcWeb.ClientReadableStream<product_service_pb.GetCategorySetResponse> {
    return this.client_.rpcCall(
      this.hostname_ + '/api.common.proto.productservice.ProductService/GetCategorySet',
      request,
      metadata || {},
      this.methodInfoGetCategorySet,
      callback);
  }

  private methodInfoGetProduct = new grpcWeb.MethodDescriptor(
    '/api.common.proto.productservice.ProductService/GetProduct',
    grpcWeb.MethodType.SERVER_STREAMING,
    product_service_pb.GetProductRequest,
    product_service_pb.GetProductResponse,
    (request: product_service_pb.GetProductRequest) => {
      return request.serializeBinary();
    },
    product_service_pb.GetProductResponse.deserializeBinary
  );

  private methodInfoGetProductDetails = new grpcWeb.MethodDescriptor(
    '/api.common.proto.productservice.ProductService/GetProductDetails',
    grpcWeb.MethodType.UNARY,
    product_service_pb.GetProductDetailsRequest,
    product_service_pb.GetProductDetailsResponse,
    (request: product_service_pb.GetProductDetailsRequest) => {
      return request.serializeBinary();
    },
    product_service_pb.GetProductDetailsResponse.deserializeBinary
  );

  private methodInfoGetCategorySet = new grpcWeb.MethodDescriptor(
    '/api.common.proto.productservice.ProductService/GetCategorySet',
    grpcWeb.MethodType.UNARY,
    product_service_pb.GetCategorySetRequest,
    product_service_pb.GetCategorySetResponse,
    (request: product_service_pb.GetCategorySetRequest) => {
      return request.serializeBinary();
    },
    product_service_pb.GetCategorySetResponse.deserializeBinary
  );

  private client_: grpcWeb.GrpcWebClientBase;

  constructor(hostname: string,
              credentials?: null | { [index: string]: string; },
              options?: null | { [index: string]: any; }) {
    if (!options) options = {};
    if (!credentials) credentials = {};
    options['format'] = 'text';

    this.hostname_ = hostname;
    this.credentials_ = credentials;
    this.options_ = options;
    this.client_ = new grpcWeb.GrpcWebClientBase(options);
  }
}
