/*8. Ejercicio de Empleado 
Crea una clase Empleado que contenga propiedades privadas para nombre, 
salario, y departamento. Implementa métodos para cambiar el salario (que no 
puede ser menor a 0) y obtener la información del empleado. Si se intenta 
establecer un salario negativo, imprime un mensaje indicativo.*/

// Clase Empleado
class Empleado {
  private nombre: string;
  private salario: number;
  private departamento: string;

  constructor(nombre: string, salario: number, departamento: string) {
    if (salario < 0) {
      console.log(` El salario no puede ser negativo. Se asignará 0 por defecto.`);
      salario = 0;
    }

    this.nombre = nombre;
    this.salario = salario;
    this.departamento = departamento;
  }

  // Método para cambiar el salario
  cambiarSalario(nuevoSalario: number): void {
    if (nuevoSalario < 0) {
      console.log(` No se puede asignar un salario negativo a "${this.nombre}".`);
      return;
    }

    this.salario = nuevoSalario;
    console.log(` Salario actualizado para "${this.nombre}": $${nuevoSalario}`);
  }

  // Método para obtener la información del empleado
  obtenerInformacion(): string {
    return ` Empleado: ${this.nombre}\n Departamento: ${this.departamento}\n  Salario: $${this.salario}`;
  }
}
const empleado1 = new Empleado("Lucía Gómez", 45000, "Finanzas");
console.log(empleado1.obtenerInformacion());

empleado1.cambiarSalario(50000);
empleado1.cambiarSalario(-1000); // Muestra advertencia

console.log(empleado1.obtenerInformacion());


const empleado2 = new Empleado("Mirta Ibañez", 60000, "Recursos Humanos");
console.log(empleado2.obtenerInformacion());

empleado2.cambiarSalario(65000);
empleado2.cambiarSalario(-5000); 

console.log(empleado2.obtenerInformacion());