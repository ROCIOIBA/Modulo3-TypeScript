/*3. Ejercicio de Estudiante 
Diseña una clase Estudiante que contenga propiedades privadas para nombre, 
edad, y calificaciones. Implementa métodos para agregar calificaciones y 
calcular el promedio. Imprime un mensaje en caso de que se intente agregar 
una calificación inválida (fuera del rango 0-100) o si no hay calificaciones para 
calcular el promedio.*/


class Estudiante {
  private _nombre: string;
  private _edad: number;
  private _calificaciones: number[] = [];

  constructor(nombre: string, edad: number) {
    this._nombre = nombre;
    this._edad = edad;
  }

  // Getters
  public getNombre(): string {
    return this._nombre;
  }

  public getEdad(): number {
    return this._edad;
  }

  public getCalificaciones(): number[] {
    return [...this._calificaciones]; // copia segura
  }

  // Método para agregar calificación con validación
  public agregarCalificacion(calificacion: number): void {
    if (calificacion >= 0 && calificacion <= 10) {
      this._calificaciones.push(calificacion);
      console.log(` Calificación ${calificacion} agregada correctamente.`);
    } else {
      console.error("  Error: La calificación debe estar entre 0 y 10.");
    }
  }

  // Método para calcular el promedio
  public calcularPromedio(): number | null {
    if (this._calificaciones.length === 0) {
      console.warn("  No hay calificaciones para calcular el promedio.");
      return null;
    }

    const suma = this._calificaciones.reduce((acc, val) => acc + val, 0);
    const promedio = suma / this._calificaciones.length;
    console.log(` Promedio de ${this._nombre}: ${promedio.toFixed(2)}`);
    return promedio;
  }
}
const estudiante1 = new Estudiante("Lucía", 20);

estudiante1.agregarCalificacion(5);
estudiante1.agregarCalificacion(9);
estudiante1.agregarCalificacion(6); // Error
estudiante1.calcularPromedio();       // Promedio: 8.67

const estudiante2 = new Estudiante("Tomás", 22);
estudiante2.calcularPromedio();       //  No hay calificaciones


const estudiante3 = new Estudiante("Ana", 19);
estudiante3.agregarCalificacion(7);
estudiante3.agregarCalificacion(8);
estudiante3.calcularPromedio();       // Promedio: 7.50

//error de calificación
estudiante3.agregarCalificacion(11); // Error