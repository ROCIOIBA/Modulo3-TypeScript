/*1. Mueblería: Actualización de Precios 
En una mueblería, se requiere un sistema que permita actualizar los precios de 
los muebles cada vez que cambien. Cada mueble tiene un nombre, un precio y 
un identificador único. Implementa las siguientes funciones: 
• Añadir un nuevo mueble. 
• Actualizar el precio de un mueble después de 3 segundos utilizando 
setTimeout(). 
• Mostrar el inventario de muebles. */
class Mueble {
  private static contador = 0;
  private id: number;
  private nombre: string;
  private precio: number;

  constructor(nombre: string, precio: number) {
    this.id = ++Mueble.contador;
    this.nombre = nombre;
    this.precio = precio;
  }

  public getId(): number {
    return this.id;
  }

  public getNombre(): string {
    return this.nombre;
  }

  public getPrecio(): number {
    return this.precio;
  }

  public setPrecio(nuevoPrecio: number): void {
    this.precio = nuevoPrecio;
  }
}

class Muebleria {
  private inventario: Mueble[] = [];

  public agregarMueble(mueble: Mueble): void {
    this.inventario.push(mueble);
  }

  public actualizarPrecio(id: number, nuevoPrecio: number): void {
    const mueble = this.inventario.find(m => m.getId() === id);
    if (mueble) {
      setTimeout(() => {
        mueble.setPrecio(nuevoPrecio);
        console.log(`Precio actualizado de ${mueble.getNombre()}: $${nuevoPrecio}`);
      }, 3000);
    } else {
      console.log(`Mueble con ID ${id} no encontrado.`);
    }
  }

  public mostrarInventario(): void {
    console.log("Inventario de muebles:");
    this.inventario.forEach(m => {
      console.log(`ID: ${m.getId()}, Nombre: ${m.getNombre()}, Precio: $${m.getPrecio()}`);
    });
  }
}

// Ejemplo de uso
const muebleria = new Muebleria();

const mueble1 = new Mueble("Sofá", 500);
const mueble2 = new Mueble("Mesa", 150);

muebleria.agregarMueble(mueble1);
muebleria.agregarMueble(mueble2);

muebleria.mostrarInventario();

muebleria.actualizarPrecio(1, 550);
