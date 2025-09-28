/*Ejercicio 1: Polimorfismo con Sobrecarga de Funciones (Tiempo de Compilación) 
Implementa una clase Calculadora que tenga un método sumar. El método debe 
estar sobrecargado para permitir la suma de: 
 Dos números enteros. 
 Tres números enteros. 
 Dos cadenas, concatenando las dos cadenas. 
*/

class Calculadora {
  // Firmas de sobrecarga
  public sumar(a: number, b: number): number;
  public sumar(a: number, b: number, c: number): number;
  public sumar(a: string, b: string): string;

  // Implementación única
  public sumar(a: any, b: any, c?: any): any {
    if (typeof a === "number" && typeof b === "number" && typeof c === "number") {
      return a + b + c;
    } else if (typeof a === "number" && typeof b === "number" && c === undefined) {
      return a + b;
    } else if (typeof a === "string" && typeof b === "string" && c === undefined) {
      return a + b;
    } else {
      console.error("❌ Error: Tipos de datos no soportados para sumar.");
      return null;
    }
  }
}
const calc = new Calculadora();

console.log(calc.sumar(5, 10));           
console.log(calc.sumar(1, 2, 3));         
console.log(calc.sumar("Hola, ", "MIRTA")); 
// console.log(calc.sumar(true, false));     
// console.log(calc.sumar(5, "test"));    
