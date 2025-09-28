/*jercicio 8: Polimorfismo y Herencia con Abstracción Compleja 
Implementa una clase abstracta Empleado con un método abstracto 
calcularSalario. Crea dos clases derivadas EmpleadoPorHora y EmpleadoFijo, 
que calculen el salario de acuerdo a las horas trabajadas y salario fijo 
respectivamente. */
// clase abstracta Empleado

abstract class Empleado {
  protected nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  // Método abstracto que debe ser implementado por las clases derivadas
  abstract calcularSalario(): number;

  // Método común para mostrar información
  mostrarInformacion(): void {
    console.log(` Empleado: ${this.nombre}`);
    console.log(` Salario calculado: $${this.calcularSalario()}`);
  }
}
class EmpleadoPorHora extends Empleado {
  private horasTrabajadas: number;
  private valorHora: number;

  constructor(nombre: string, horasTrabajadas: number, valorHora: number) {
    super(nombre);
    this.horasTrabajadas = horasTrabajadas;
    this.valorHora = valorHora;
  }

  calcularSalario(): number {
    return this.horasTrabajadas * this.valorHora;
  }
}
class EmpleadoFijo extends Empleado {
  private salarioMensual: number;

  constructor(nombre: string, salarioMensual: number) {
    super(nombre);
    this.salarioMensual = salarioMensual;
  }

  calcularSalario(): number {
    return this.salarioMensual;
  }
}
const empleado1 = new EmpleadoPorHora("Mirta Dev", 160, 250);
const empleado2 = new EmpleadoFijo("Bernardita Bauque", 120000);

empleado1.mostrarInformacion();
empleado2.mostrarInformacion();
