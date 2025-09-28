/*Ejercicio 8: Integramos contenidos - Animales 
1. Crea un pequeño sistema de gestión de Animales que incluya las clases 
Animal, Mascota, y MascotaExotica.
*/


// Clase base
class Animal {
  constructor(public nombre: string, public tipo: string) {}

  mostrarInformacion(): string {
    return `Animal: ${this.nombre}, Tipo: ${this.tipo}`;
  }
}

// Clase Mascota que extiende Animal
class Mascota extends Animal {
  constructor(nombre: string, tipo: string, public dueño: string) {
    super(nombre, tipo);
  }

  mostrarInformacion(): string {
    return `${super.mostrarInformacion()}, Dueño: ${this.dueño}`;
  }
}

// Clase MascotaExotica que extiende Animal
class MascotaExotica extends Animal {
  constructor(nombre: string, tipo: string, public habitat: string) {
    super(nombre, tipo);
  }

  mostrarInformacion(): string {
    return `${super.mostrarInformacion()}, Hábitat: ${this.habitat}`;
  }
}

// Ejemplos de instanciación
const perro = new Mascota("Firulais", "Perro", "Mirta");
const loro = new MascotaExotica("Paco", "Loro", "Selva tropical");

console.log(perro.mostrarInformacion());
console.log(loro.mostrarInformacion());



