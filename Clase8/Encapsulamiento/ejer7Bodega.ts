/*7. Ejercicio de Bodega 
Diseña una clase Bodega que tenga propiedades privadas para nombre, 
direccion, y inventario (un array de objetos con producto y cantidad). 
Implementa métodos para agregar productos al inventario, eliminar productos, 
y listar el inventario. Si se intenta agregar un producto con una cantidad 
negativa, imprime un mensaje informativo.*/

// Definición del tipo para los items del inventario

type ItemInventario = {
  producto: string;
  cantidad: number;
};
// Clase Bodega
class Bodega {
  private nombre: string;
  private direccion: string;
  private inventario: ItemInventario[];

  constructor(nombre: string, direccion: string) {
    this.nombre = nombre;
    this.direccion = direccion;
    this.inventario = [];
  }

  // Método para agregar productos
  agregarProducto(producto: string, cantidad: number): void {
    if (cantidad <= 0) {
      console.log(` No se puede agregar "${producto}" con cantidad negativa o cero.`);
      return;
    }

    const existente = this.inventario.find(item => item.producto === producto);
    if (existente) {
      existente.cantidad += cantidad;
    } else {
      this.inventario.push({ producto, cantidad });
    }

    console.log(` Se agregó "${producto}" con cantidad ${cantidad} al inventario.`);
  }

  // Método para eliminar productos
  eliminarProducto(producto: string): void {
    const index = this.inventario.findIndex(item => item.producto === producto);
    if (index !== -1) {
      this.inventario.splice(index, 1);
      console.log(` Producto "${producto}" eliminado del inventario.`);
    } else {
      console.log(` Producto "${producto}" no encontrado en el inventario.`);
    }
  }

  // Método para listar el inventario
  listarInventario(): void {
    console.log(` Inventario de la bodega "${this.nombre}":`);
    if (this.inventario.length === 0) {
      console.log("🔍 Inventario vacío.");
    } else {
      this.inventario.forEach(item => {
        console.log(`- ${item.producto}: ${item.cantidad} unidades`);
      });
    }
  }
}
const bodega = new Bodega("Bodega Central", "Calle Falsa 123");

bodega.agregarProducto("Arroz", 100);
bodega.agregarProducto("Fideos", 50);
bodega.agregarProducto("Arroz", 25);     // Suma al stock existente
bodega.agregarProducto("Lentejas", -10); // Muestra advertencia

bodega.listarInventario();

bodega.eliminarProducto("Fideos");
bodega.eliminarProducto("Pan");          // Producto no encontrado

bodega.listarInventario();
