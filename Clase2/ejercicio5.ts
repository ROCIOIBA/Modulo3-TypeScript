/*Ejercicio 5: Función con parámetros rest 
Consigna: Crea una función llamada sumarTodos que acepte una cantidad 
indefinida de números y devuelva su suma. Luego, llama a la función con varios 
números y muestra el resultado en la consola.
*/
function sumarTodos(...numeros: number[]): number {
    return numeros.reduce((acumulador, actual) => acumulador + actual, 0);
}

console.log("Suma de 1, 2 y 3:", sumarTodos(1, 2, 3));
console.log("Suma de 5, 10, 15 y 20:", sumarTodos(5, 10, 15, 20));