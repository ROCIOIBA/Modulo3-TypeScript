/*6. Ejercicio de Supermercado 
Crea una clase Producto que contenga propiedades privadas como nombre, 
precio y cantidad. Utiliza getters y setters, asegurándote de que precio no sea 
negativo y que cantidad no sea menor que 0.*/


class Producto {
  private _nombre: string;
  private _precio!: number;   // afirmación no nula
  private _cantidad!: number; // afirmación no nula

  constructor(nombre: string, precio: number, cantidad: number) {
    this._nombre = nombre;
    this.setPrecio(precio);     // validación mediante setter
    this.setCantidad(cantidad); // validación mediante setter
  }

  // Getter y Setter para nombre
  public getNombre(): string {
    return this._nombre;
  }

  public setNombre(nombre: string): void {
    this._nombre = nombre;
  }

  // Getter y Setter para precio
  public getPrecio(): number {
    return this._precio;
  }

  public setPrecio(precio: number): void {
    if (precio >= 0) {
      this._precio = precio;
    } else {
      console.error("Error: El precio no puede ser negativo.");
    }
  }

  // Getter y Setter para cantidad
  public getCantidad(): number {
    return this._cantidad;
  }

  public setCantidad(cantidad: number): void {
    if (cantidad >= 0) {
      this._cantidad = cantidad;
    } else {
      console.error(" Error: La cantidad no puede ser menor que 0.");
    }
  }
}
const producto1 = new Producto("Yerba Mate", 1200, 10);
console.log(`Producto: ${producto1.getNombre()}`);
console.log(`Precio: $${producto1.getPrecio()}`);
console.log(`Cantidad: ${producto1.getCantidad()} unidades`);

producto1.setPrecio(-500);    // Error
producto1.setCantidad(-3);    //  Error
producto1.setPrecio(1300);   // Precio actualizado