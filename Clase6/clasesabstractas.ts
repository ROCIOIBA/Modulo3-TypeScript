/*Ejercicio 2: Clases Abstractas - Sistema de Vehículos 
Crea una clase abstracta Vehiculo con una propiedad velocidad y un método 
abstracto mover(). Luego, implementa dos clases concretas: Auto y Bicicleta. Usa 
los modificadores de acceso para controlar la visibilidad de las propiedades. 
*/

// Clase abstracta Vehiculo
abstract class Vehiculo {
  protected velocidad: number;

  constructor(velocidad: number) {
    this.velocidad = velocidad;
  }

  // Método abstracto que debe ser implementado por las subclases
  abstract mover(): void;
}

// Clase Auto que extiende Vehiculo
class Auto extends Vehiculo {
  private marca: string;

  constructor(velocidad: number, marca: string) {
    super(velocidad);
    this.marca = marca;
  }

  mover(): void {
    console.log(`El auto ${this.marca} se mueve a ${this.velocidad} km/h.`);
  }
}

// Clase Bicicleta que extiende Vehiculo
class Bicicleta extends Vehiculo {
  private tipo: string;

  constructor(velocidad: number, tipo: string) {
    super(velocidad);
    this.tipo = tipo;
  }

  mover(): void {
    console.log(`La bicicleta ${this.tipo} avanza a ${this.velocidad} km/h.`);
  }
}

// Ejemplo de uso
const miAuto = new Auto(100, "Toyota");
const miBici = new Bicicleta(25, "Montaña");

miAuto.mover();   // El auto Toyota se mueve a 100 km/h.
miBici.mover();   // La bicicleta Montaña avanza a 25 km/h.
