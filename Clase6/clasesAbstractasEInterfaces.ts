/*Ejercicio 5: Decidir Entre Clases Abstractas e Interfaces 
Diseña un sistema de transporte público. Define: 
• Una interfaz VehiculoElectrico con el método cargarBateria(). 
• Una clase abstracta Transporte con el método abstracto mover(). 
Implementa ambas estructuras en una clase concreta AutobusElectrico. 
*/

// Interfaz VehiculoElectrico
interface VehiculoElectrico {
  cargarBateria(): void;
}

// Clase abstracta Transporte
abstract class Transporte {
  protected capacidad: number;

  constructor(capacidad: number) {
    this.capacidad = capacidad;
  }

  abstract mover(): void;
}

// Clase concreta que implementa ambas estructuras
class AutobusElectrico extends Transporte implements VehiculoElectrico {
  private nivelBateria: number;

  constructor(capacidad: number, nivelBateria: number) {
    super(capacidad);
    this.nivelBateria = nivelBateria;
  }

  cargarBateria(): void {
    this.nivelBateria = 100;
    console.log("Batería cargada al 100%.");
  }

  mover(): void {
    if (this.nivelBateria > 0) {
      console.log(`El autobús se mueve con ${this.nivelBateria}% de batería y capacidad para ${this.capacidad} pasajeros.`);
      this.nivelBateria -= 10;
    } else {
      console.log("Batería agotada. No se puede mover.");
    }
  }
}

// Ejemplo de uso
const colectivo = new AutobusElectrico(40, 50);
colectivo.mover();         // Se mueve con 50% de batería
colectivo.cargarBateria(); // Carga batería
colectivo.mover();         // Se mueve con 100% de batería
