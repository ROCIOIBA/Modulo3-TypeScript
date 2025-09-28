/*Ejercicio 1: Declarar y usar funciones con tipos 
Consigna: Crea una función llamada multiplicarNumeros que acepte dos 
parámetros, ambos de tipo number, y retorne el producto de ambos números. 
Luego, muestra el resultado en consola llamando a la función.*/

function multiplicarNumeros(a: number, b: number): number {
    return a * b;
}

let resultado = multiplicarNumeros(5, 10);
console.log("Resultado de la multiplicación:", resultado);