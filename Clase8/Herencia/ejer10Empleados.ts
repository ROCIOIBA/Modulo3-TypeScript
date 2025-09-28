/*Ejercicio 10: Sistema de Gestión de Empleados 
Consigna: Crea una clase base Empleado con propiedades protegidas nombre y 
salario, y un método calcularSalario(). Crea dos clases derivadas 
EmpleadoTiempoCompleto y EmpleadoMedioTiempo. Ambas clases deben 
sobrescribir el método calcularSalario() con sus propias lógicas (empleados de 
tiempo completo tienen un salario fijo, mientras que los empleados de medio 
tiempo cobran por hora). 
Además, crea una interfaz BeneficiosLaborales que tenga el método 
calcularBeneficios(). Solo los empleados de tiempo completo implementarán 
esta interfaz. */// Interfaz para beneficios laborales


interface BeneficiosLaborales {
  calcularBeneficios(): string;
}

// Clase base Empleado
abstract class Empleado {
  protected nombre: string;
  protected salario: number;

  constructor(nombre: string, salario: number) {
    this.nombre = nombre;
    this.salario = salario;
  }

  abstract calcularSalario(): number;

  get info(): string {
    return `Empleado: ${this.nombre}, Salario base: $${this.salario}`;
  }
}

// Empleado de tiempo completo
class EmpleadoTiempoCompleto extends Empleado implements BeneficiosLaborales {
  constructor(nombre: string, salarioFijo: number) {
    super(nombre, salarioFijo);
  }

  calcularSalario(): number {
    return this.salario; // salario fijo mensual
  }

  calcularBeneficios(): string {
    return "Beneficios: Obra social, vacaciones pagas, aguinaldo.";
  }
}

// Empleado de medio tiempo
class EmpleadoMedioTiempo extends Empleado {
  private horasTrabajadas: number;

  constructor(nombre: string, salarioPorHora: number, horasTrabajadas: number) {
    super(nombre, salarioPorHora);
    this.horasTrabajadas = horasTrabajadas;
  }

  calcularSalario(): number {
    return this.salario * this.horasTrabajadas;
  }
}

// Ejemplo de uso

const fullTime = new EmpleadoTiempoCompleto("Mirta", 500000);
const partTime = new EmpleadoMedioTiempo("Luis", 2500, 80);

console.log(fullTime.info);
console.log("Salario mensual: $" + fullTime.calcularSalario());
console.log(fullTime.calcularBeneficios());

console.log(partTime.info);
console.log("Salario mensual: $" + partTime.calcularSalario());
