/*Ejercicio 10: Sistema de Gestión de Empleados 
Consigna: Crea una clase base Empleado con propiedades protegidas nombre y 
salario, y un método calcularSalario(). Crea dos clases derivadas 
EmpleadoTiempoCompleto y EmpleadoMedioTiempo. Ambas clases deben 
sobrescribir el método calcularSalario() con sus propias lógicas (empleados de 
tiempo completo tienen un salario fijo, mientras que los empleados de medio 
tiempo cobran por hora). 
Además, crea una interfaz BeneficiosLaborales que tenga el método 
calcularBeneficios(). Solo los empleados de tiempo completo implementarán 
esta interfaz. */

// Simulación de interfaz BeneficiosLaborales
/*
Esta clase está simulando una interfaz en JavaScript, ya que el lenguaje no tiene interfaces nativas como TypeScript. 
Se usa como una estructura base que define un método obligatorio (calcularBeneficios()), pero no lo implementa.*/
class BeneficiosLaborales {
  calcularBeneficios() {
    throw new Error("Método calcularBeneficios() debe ser implementado");
  }
}

// Clase base Empleado
class Empleado {
  constructor(nombre, salario) {
    this._nombre = nombre;       // protegidos por convención
    this._salario = salario;
  }

  calcularSalario() {
    throw new Error("Método calcularSalario() debe ser sobrescrito");
  }

  get info() {
    return `Empleado: ${this._nombre}, Salario base: $${this._salario}`;
  }
}

// Empleado de tiempo completo
class EmpleadoTiempoCompleto extends Empleado {
  constructor(nombre, salarioFijo) {
    super(nombre, salarioFijo);
  }

  calcularSalario() {
    return this._salario; // salario fijo mensual
  }

  calcularBeneficios() {
    return "Beneficios: Obra social, vacaciones pagas, aguinaldo.";
  }
}

// Empleado de medio tiempo
class EmpleadoMedioTiempo extends Empleado {
  constructor(nombre, salarioPorHora, horasTrabajadas) {
    super(nombre, salarioPorHora);
    this._horasTrabajadas = horasTrabajadas;
  }

  calcularSalario() {
    return this._salario * this._horasTrabajadas;
  }
}

// Ejemplo de uso
const fullTime = new EmpleadoTiempoCompleto("Laura", 500000);
const partTime = new EmpleadoMedioTiempo("Lorena", 2500, 80);

console.log(fullTime.info);
console.log("Salario mensual: $" + fullTime.calcularSalario());
console.log(fullTime.calcularBeneficios());

console.log(partTime.info);
console.log("Salario mensual: $" + partTime.calcularSalario());
// console.log(partTime.calcularBeneficios());  No implementa beneficios
