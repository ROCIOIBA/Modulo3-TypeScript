/*Ejercicio 1: Declarar y asignar tipos primitivos 
Crea un programa en TypeScript donde se declaren variables para almacenar tu 
nombre, edad y si eres estudiante, utilizando los tipos de datos correctos. 
Luego, imprime esos valores en la consola. */


let nombre: string = "Mirta";
let edad: number = 30;
let esEstudiante: boolean = true;

console.log("Nombre:", nombre);
console.log("Edad:", edad);
console.log("¿Es estudiante?", esEstudiante);
console.log(`Hola, mi nombre es ${nombre}, tengo ${edad} años y es ${esEstudiante ? "verdadero" : "falso"} que soy estudiante.`);