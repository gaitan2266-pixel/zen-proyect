class ImagenServidor {
  public lastModified: number;
  public name: string;
  public size: number;
  public type: string;
  public webkitRelativePath: string;

  constructor() {
    this.lastModified = 0;
    this.name = "";
    this.size = 0;
    this.type = "";
    this.webkitRelativePath = "";
  }

  public getLastModified(): number {
    return this.lastModified;
  }

  public setLastModified(lastModified: number): void {
    this.lastModified = lastModified;
  }

  public getName(): string {
    return this.name;
  }

  public setName(name: string): void {
    this.name = name;
  }

  public getSize(): number {
    return this.size;
  }

  public setSize(size: number): void {
    this.size = size;
  }

  public getType(): string {
    return this.type;
  }

  public setType(type: string): void {
    this.type = type;
  }

  public getWebkitRelativePath(): string {
    return this.webkitRelativePath;
  }

  public setWebkitRelativePath(webkitRelativePath: string): void {
    this.webkitRelativePath = webkitRelativePath;
  }
}

export default ImagenServidor;
