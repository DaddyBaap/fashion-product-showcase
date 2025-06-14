
// Generated protocol buffer code for address

export class Address {
  private fullAddress_: string = '';
  private latitude_: number = 0;
  private longitude_: number = 0;
  private postalCode_: string = '';
  private city_: string = '';
  private state_: string = '';
  private country_: string = '';

  getFullAddress() { return this.fullAddress_; }
  setFullAddress(value: string) { this.fullAddress_ = value; }

  getLatitude() { return this.latitude_; }
  setLatitude(value: number) { this.latitude_ = value; }

  getLongitude() { return this.longitude_; }
  setLongitude(value: number) { this.longitude_ = value; }

  getPostalCode() { return this.postalCode_; }
  setPostalCode(value: string) { this.postalCode_ = value; }

  getCity() { return this.city_; }
  setCity(value: string) { this.city_ = value; }

  getState() { return this.state_; }
  setState(value: string) { this.state_ = value; }

  getCountry() { return this.country_; }
  setCountry(value: string) { this.country_ = value; }

  serializeBinary(): Uint8Array {
    return new Uint8Array();
  }

  static deserializeBinary(bytes: Uint8Array): Address {
    return new Address();
  }
}
