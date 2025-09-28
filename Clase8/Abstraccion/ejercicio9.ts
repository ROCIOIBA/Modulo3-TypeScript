/*Ejercicio 9: Sistema de Gestión de Compras 
Crea un sistema que gestione productos y órdenes de compra. Usa una clase 
abstracta Producto, clases concretas Electrónico y Alimento, y una clase 
OrdenCompra que contenga múltiples productos. */

abstract class Producto {
  protected nombre: string;
  protected precio: number;

  constructor(nombre: string, precio: number) {
    this.nombre = nombre;
    this.precio = precio;
  }

  public getNombre(): string {
    return this.nombre;
  }

  public getPrecio(): number {
    return this.precio;
  }

  // Método abstracto que debe ser implementado por las subclases
  public abstract obtenerDescripcion(): string;
}
class Electronico extends Producto {
  private garantiaMeses: number;

  constructor(nombre: string, precio: number, garantiaMeses: number) {
    super(nombre, precio);
    this.garantiaMeses = garantiaMeses;
  }

  public obtenerDescripcion(): string {
    return ` Electrónico: ${this.nombre}, Precio: $${this.precio}, Garantía: ${this.garantiaMeses} meses`;
  }
}
class Alimento extends Producto {
  private fechaVencimiento: string;

  constructor(nombre: string, precio: number, fechaVencimiento: string) {
    super(nombre, precio);
    this.fechaVencimiento = fechaVencimiento;
  }

  public obtenerDescripcion(): string {
    return ` Alimento: ${this.nombre}, Precio: $${this.precio}, Vence: ${this.fechaVencimiento}`;
  }
}
class OrdenCompra {
  private productos: Producto[] = [];

  public agregarProducto(producto: Producto): void {
    this.productos.push(producto);
    console.log(` Producto agregado: ${producto.getNombre()}`);
  }

  public calcularTotal(): number {
    return this.productos.reduce((total, p) => total + p.getPrecio(), 0);
  }

  public mostrarResumen(): void {
    console.log(" Resumen de la orden:");
    this.productos.forEach(p => console.log(p.obtenerDescripcion()));
    console.log(` Total: $${this.calcularTotal()}`);
  }
}
const orden = new OrdenCompra();

const laptop = new Electronico("Notebook Lenovo", 350000, 24);
const leche = new Alimento("Leche Entera", 1200, "2025-09-15");

orden.agregarProducto(laptop);
orden.agregarProducto(leche);

orden.mostrarResumen();
