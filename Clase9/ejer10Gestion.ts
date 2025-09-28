/*Ejercicio 10: Sistema de Gestión de Inventario en una Tienda de Belleza 
Crea un sistema de gestión de productos en una tienda de belleza. Define una 
clase Producto con atributos como nombre, precio y categoria. Luego, crea una 
clase Inventario que gestione un conjunto de productos y tenga métodos para 
agregar, eliminar y buscar productos por categoría. Usa polimorfismo para 
manejar diferentes tipos de productos, como Cosmetico, TratamientoCapilar, 
etc. */

abstract class Producto {
  constructor(
    public nombre: string,
    public precio: number,
    public categoria: string
  ) {}

  abstract descripcion(): string;
}
class Cosmetico extends Producto {
  constructor(nombre: string, precio: number) {
    super(nombre, precio, "Cosmético");
  }

  descripcion(): string {
    return ` Cosmético: ${this.nombre} - $${this.precio}`;
  }
}

class TratamientoCapilar extends Producto {
  constructor(nombre: string, precio: number) {
    super(nombre, precio, "Tratamiento Capilar");
  }

  descripcion(): string {
    return ` Tratamiento Capilar: ${this.nombre} - $${this.precio}`;
  }
}
class Inventario {
  private productos: Producto[] = [];

  agregarProducto(producto: Producto): void {
    this.productos.push(producto);
    console.log(` Producto agregado: ${producto.descripcion()}`);
  }

  eliminarProducto(nombre: string): void {
    const index = this.productos.findIndex(p => p.nombre === nombre);
    if (index !== -1) {
      const eliminado = this.productos.splice(index, 1)[0];
      if (eliminado) {
        console.log(`Producto eliminado: ${eliminado.descripcion()}`);
      }
    } else {
      console.log("Producto no encontrado.");
    }
  }

  buscarPorCategoria(categoria: string): Producto[] {
    return this.productos.filter(p => p.categoria === categoria);
  }

  mostrarInventario(): void {
    console.log(" Inventario completo:");
    this.productos.forEach(p => console.log(p.descripcion()));
  }
}
const inventario = new Inventario();

inventario.agregarProducto(new Cosmetico("Labial Rojo", 1200));
inventario.agregarProducto(new TratamientoCapilar("Shampoo Reparador", 1800));
inventario.agregarProducto(new Cosmetico("Rímel Volumen", 1500));

inventario.mostrarInventario();

const cosmeticos = inventario.buscarPorCategoria("Cosmético");
console.log(" Cosméticos encontrados:");
cosmeticos.forEach(c => console.log(c.descripcion()));

inventario.eliminarProducto("Labial Rojo");
inventario.mostrarInventario();
