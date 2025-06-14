
// Generated protocol buffer code for header

export class RequestHeader {
  private customerAddress_?: any;

  getCustomerAddress() { return this.customerAddress_; }
  setCustomerAddress(value: any) { this.customerAddress_ = value; }

  serializeBinary(): Uint8Array {
    return new Uint8Array();
  }

  static deserializeBinary(bytes: Uint8Array): RequestHeader {
    return new RequestHeader();
  }
}

export class ResponseHeader {
  private status_: number = 0;

  getStatus() { return this.status_; }
  setStatus(value: number) { this.status_ = value; }

  serializeBinary(): Uint8Array {
    return new Uint8Array();
  }

  static deserializeBinary(bytes: Uint8Array): ResponseHeader {
    return new ResponseHeader();
  }
}
