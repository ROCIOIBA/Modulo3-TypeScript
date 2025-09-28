/*Ejercicio 7: Herencia y Polimorfismo con Clases Abstractas y Métodos 
Sobrecargados 
Crea una clase abstracta InstrumentoMusical con un método tocar. Crea dos 
clases derivadas Guitarra y Piano, que sobrescriban este método para tocar el 
instrumento de manera diferente. Además, agrega una sobrecarga del método 
tocar en la clase base para permitir tocar con o sin acompañamiento.*/

// Clase abstracta InstrumentoMusical

abstract class InstrumentoMusical {
  protected nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  // Método abstracto que será sobrescrito por las clases derivadas
  abstract tocar(): void;

  // Sobrecarga del método tocar: con o sin acompañamiento
  tocarConAcompanamiento(): void;
  tocarConAcompanamiento(acompanamiento: string): void;
  tocarConAcompanamiento(acompanamiento?: string): void {
    if (acompanamiento) {
      console.log(` Tocando ${this.nombre} con acompañamiento de ${acompanamiento}.`);
    } else {
      console.log(` Tocando ${this.nombre} sin acompañamiento.`);
    }
  }
}

class Guitarra extends InstrumentoMusical {
  constructor() {
    super("Guitarra");
  }

  tocar(): void {
    console.log(" Rasgueando acordes en la guitarra.");
  }
}

class Piano extends InstrumentoMusical {
  constructor() {
    super("Piano");
  }

  tocar(): void {
    console.log(" Tocando melodías suaves en el piano.");
  }
}

const miGuitarra = new Guitarra();
const miPiano = new Piano();

miGuitarra.tocar(); // Método sobrescrito
miGuitarra.tocarConAcompanamiento(); // Sin acompañamiento
miGuitarra.tocarConAcompanamiento("batería"); // Con acompañamiento

miPiano.tocar(); // Método sobrescrito
miPiano.tocarConAcompanamiento("violín");
