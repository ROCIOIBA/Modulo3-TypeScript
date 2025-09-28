/*Ejercicio 1: Abstracción Básica - Ejemplo del Mundo Real 
Modela un sistema de cafetería. Crea una interfaz Bebida que defina un método 
preparar(). Implementa esta interfaz en dos clases: Cafe y Te. Usa abstracción 
para que ambas bebidas oculten su lógica de preparación interna pero 
expongan un comportamiento común.

*/


// Interfaz Bebida
interface Bebida {
  preparar(): void;
}

// Clase Cafe que implementa Bebida
class Cafe implements Bebida {
  preparar(): void {
    console.log("Preparando café: moler granos, hervir agua, servir.");
  }
}

// Clase Te que implementa Bebida
class Te implements Bebida {
  preparar(): void {
    console.log("Preparando té: calentar agua, infusionar hojas, servir.");
  }
}

// Ejemplo de uso
const miCafe = new Cafe();
const miTe = new Te();

miCafe.preparar(); // Salida: Preparando café: moler granos, hervir agua, servir.
miTe.preparar();   // Salida: Preparando té: calentar agua, infusionar hojas, servir.
