class Position {
  public lat: number;
  public lng: number;

  constructor() {
    this.lat = 0;
    this.lng = 0;
  }

  public getLat(): number {
    return this.lat;
  }

  public setLat(lat: number): void {
    this.lat = lat;
  }

  public getLng(): number {
    return this.lng;
  }

  public setLng(lng: number): void {
    this.lng = lng;
  }

  tostring(): string {
    return "Latitud: " + this.lat + " Longitud: " + this.lng;
  }
}

export default Position;
