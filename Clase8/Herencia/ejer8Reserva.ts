/*Ejercicio 8: Sistema de Reserva de Hotel 
Consigna: Crea un sistema para gestionar las reservas de un hotel. Define una 
clase base Cliente con propiedades privadas como nombre, numeroHabitacion, 
y un método reservar(). Luego, crea dos clases derivadas ClientePremium y 
ClienteCorporativo que sobrescriban el método reservar() para añadir 
funcionalidades adicionales. 
Adicionalmente, crea una interfaz Beneficios con un método accederBeneficios(). 
Ambas clases derivadas deben implementar esta interfaz. En la clase 
ClientePremium, el cliente podrá acceder al spa y desayuno gratis, y en la clase 
ClienteCorporativo, el cliente podrá acceder a salas de reuniones y descuentos. */
// Interfaz de beneficios

interface Beneficios {
  accederBeneficios(): string;
}

// Clase base Cliente
class Cliente {
  #nombre: string;
  #numeroHabitacion: number;

  constructor(nombre: string, numeroHabitacion: number) {
    this.#nombre = nombre;
    this.#numeroHabitacion = numeroHabitacion;
  }

  reservar(): string {
    return `${this.#nombre} ha reservado la habitación ${this.#numeroHabitacion}.`;
  }

  get info(): string {
    return `Cliente: ${this.#nombre}, Habitación: ${this.#numeroHabitacion}`;
  }
}

// Cliente Premium
class ClientePremium extends Cliente implements Beneficios {
  reservar(): string {
    return `${super.reservar()} ¡Incluye acceso al spa y desayuno gratis!`;
  }

  accederBeneficios(): string {
    return "Beneficios Premium: Spa y desayuno incluido.";
  }
}

// Cliente Corporativo
class ClienteCorporativo extends Cliente implements Beneficios {
  reservar(): string {
    return `${super.reservar()} ¡Incluye acceso a salas de reuniones y descuentos corporativos!`;
  }

  accederBeneficios(): string {
    return "Beneficios Corporativos: Salas de reuniones y descuentos.";
  }
}

// Ejemplos de uso
const cliente1 = new ClientePremium("Mirta", 101);
const cliente2 = new ClienteCorporativo("Empresa XYZ", 202);

console.log(cliente1.reservar()); // Mirta ha reservado...
console.log(cliente1.accederBeneficios()); // Spa y desayuno

console.log(cliente2.reservar()); // Empresa XYZ ha reservado...
console.log(cliente2.accederBeneficios()); // Salas y descuentos
