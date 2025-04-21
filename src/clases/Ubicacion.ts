import Position from "./Position";

class Ubicacion {
  public position: Position;
  public title: string;

  constructor() {
    this.position = new Position();
    this.title = "";
  }

  public getPosition(): Position {
    return this.position;
  }

  public setPosition(position: Position): void {
    this.position = position;
  }

  public getTitle(): string {
    return this.title;
  }

  public setTitle(title: string): void {
    this.title = title;
  }

  tostring(): string {
    return "Posicion: " + this.position.tostring() + " Titulo: " + this.title;
  }
}

export default Ubicacion;
