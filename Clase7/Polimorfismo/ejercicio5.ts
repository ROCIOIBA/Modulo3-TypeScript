/*Ejercicio 5: Uso de Interfaces para Polimorfismo 
Crea una interfaz Empleado con un método trabajar. Implementa esta interfaz 
en clases Programador y Disenador, donde cada clase debe implementar el 
método con su propia lógica. Luego, crea una función que reciba un objeto de 
tipo Empleado y llame a su método trabajar. */

// Interfaz
interface Empleado {
  trabajar(): void;
}

// Clase Programador
class Programador implements Empleado {
  private nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  public trabajar(): void {
    console.log(` El programador ${this.nombre} está escribiendo código TypeScript.`);
  }
}

// Clase Disenador
class Disenador implements Empleado {
  private nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  public trabajar(): void {
    console.log(`  El diseñador ${this.nombre} está creando interfaces visuales.`);
  }
}
function ejecutarTrabajo(empleado: Empleado): void {
  empleado.trabajar();
}

const Luciano = new Programador("Luciano");
const ANA = new Disenador("Ana");

ejecutarTrabajo(Luciano);
ejecutarTrabajo(ANA);
