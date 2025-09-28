/*Ejercicio 9: Sistema de Tienda en Línea 
Consigna: Desarrolla un sistema para una tienda en línea. Crea una clase base 
Producto que tenga propiedades como nombre, precio, y un método 
detallesProducto(). Luego, crea dos clases derivadas: Electronico y Ropa, ambas 
deben sobrescribir el método detallesProducto() con información más 
específica. 
Crea una interfaz Envio que defina el método calcularEnvio(). La clase 
Electronico debe implementar esta interfaz y el cálculo del envío será un 10% 
del precio del producto. */

// Simulación de interfaz Envio
class Envio {
  calcularEnvio() {
    throw new Error("Método calcularEnvio() debe ser implementado");
  }
}

// Clase base Producto
class Producto {
  constructor(nombre, precio) {
    this.nombre = nombre;
    this.precio = precio;
  }

  detallesProducto() {
    return `Producto: ${this.nombre}, Precio: $${this.precio}`;
  }
}

// Clase derivada: Electrónico
class Electronico extends Producto {
  constructor(nombre, precio, garantia) {
    super(nombre, precio);
    this.garantia = garantia;
  }

  detallesProducto() {
    return `${super.detallesProducto()}, Garantía: ${this.garantia} año(s)`;
  }

  calcularEnvio() {
    return this.precio * 0.10;
  }
}

// Clase derivada: Ropa
class Ropa extends Producto {
  constructor(nombre, precio, talla) {
    super(nombre, precio);
    this.talla = talla;
  }

  detallesProducto() {
    return `${super.detallesProducto()}, Talla: ${this.talla}`;
  }
}

// Ejemplo de uso
const laptop = new Electronico("Laptop Gamer", 2000, 2);
const camiseta = new Ropa("Camiseta Oversize", 35, "M");

console.log(laptop.detallesProducto()); // Producto + garantía
console.log("Costo de envío: $" + laptop.calcularEnvio()); // 10% del precio

console.log(camiseta.detallesProducto()); // Producto + talla
// camiseta.calcularEnvio();  No implementa Envio
