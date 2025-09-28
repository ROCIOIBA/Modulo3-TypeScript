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

// Simulación de interfaz Beneficios

class Beneficios {
  accederBeneficios() {
    throw new Error("Método accederBeneficios() debe ser implementado");
  }
}

// Clase base Cliente
class Cliente {
  #nombre;
  #numeroHabitacion;

  constructor(nombre, numeroHabitacion) {
    this.#nombre = nombre;
    this.#numeroHabitacion = numeroHabitacion;
  }

  reservar() {
    return `${this.#nombre} ha reservado la habitación ${this.#numeroHabitacion}.`;
  }

  get info() {
    return {
      nombre: this.#nombre,
      habitacion: this.#numeroHabitacion
    };
  }
}

// Cliente Premium
class ClientePremium extends Cliente {
  reservar() {
    return `${super.reservar()} Incluye acceso al spa y desayuno gratis.`;
  }

  accederBeneficios() {
    return "Beneficios Premium: Spa y desayuno incluido.";
  }
}

// Cliente Corporativo
class ClienteCorporativo extends Cliente {
  reservar() {
    return `${super.reservar()} Incluye salas de reuniones y descuentos corporativos.`;
  }

  accederBeneficios() {
    return "Beneficios Corporativos: Salas de reuniones y descuentos.";
  }
}

// Ejemplo de uso
const cliente1 = new ClientePremium("Mirta", 101);
const cliente2 = new ClienteCorporativo("Empresa XYZ", 202);

console.log(cliente1.reservar());
console.log(cliente1.accederBeneficios());

console.log(cliente2.reservar());
console.log(cliente2.accederBeneficios());


/* ¿Qué significa el símbolo # delante de las propiedades?

Es la forma moderna en JavaScript de declarar propiedades privadas reales dentro de una clase.
 A diferencia de la convención con guiones bajos (_nombre), el # sí impide el acceso externo.*/