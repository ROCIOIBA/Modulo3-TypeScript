/*Ejercicio 9: Sistema de Tienda en Línea 
Consigna: Desarrolla un sistema para una tienda en línea. Crea una clase base 
Producto que tenga propiedades como nombre, precio, y un método 
detallesProducto(). Luego, crea dos clases derivadas: Electronico y Ropa, ambas 
deben sobrescribir el método detallesProducto() con información más 
específica. 
Crea una interfaz Envio que defina el método calcularEnvio(). La clase 
Electronico debe implementar esta interfaz y el cálculo del envío será un 10% 
del precio del producto. */

// Interfaz Envio
interface Envio {
  calcularEnvio(): number;
}

// Clase base Producto
class Producto {
  protected nombre: string;
  protected precio: number;

  constructor(nombre: string, precio: number) {
    this.nombre = nombre;
    this.precio = precio;
  }

  detallesProducto(): string {
    return `Producto: ${this.nombre}, Precio: $${this.precio}`;
  }
}

// Clase derivada: Electrónico
class Electronico extends Producto implements Envio {
  private garantia: number;

  constructor(nombre: string, precio: number, garantia: number) {
    super(nombre, precio);
    this.garantia = garantia;
  }

  detallesProducto(): string {
    return `${super.detallesProducto()}, Garantía: ${this.garantia} año(s)`;
  }

  calcularEnvio(): number {
    return this.precio * 0.10;
  }
}

// Clase derivada: Ropa
class Ropa extends Producto {
  private talla: string;

  constructor(nombre: string, precio: number, talla: string) {
    super(nombre, precio);
    this.talla = talla;
  }

  detallesProducto(): string {
    return `${super.detallesProducto()}, Talla: ${this.talla}`;
  }
}

// Ejemplo de uso
const laptop = new Electronico("Laptop Gamer", 2000, 2);
const camiseta = new Ropa("Camiseta Oversize", 35, "M");

console.log(laptop.detallesProducto()); // Producto + garantía
console.log("Costo de envío: $" + laptop.calcularEnvio()); // Costo de envío
console.log(camiseta.detallesProducto()); // Producto + talla