/*Ejercicio 6: Tipos de parámetros y funciones que retornan objetos 
Consigna: Crea una función llamada crearPersona que acepte tres parámetros: 
nombre (string), edad (number), y pais (string). La función debe devolver un 
objeto que tenga esas propiedades. Luego, imprime el objeto retornado en la 
consola. 
*/
function crearPersona(nombre: string, edad: number, pais: string) {
    return { nombre, edad, pais };
}

let persona1 = crearPersona("Ariel", 25, "Argentina");
let persona2 = crearPersona("Alicia", 30, "España");

console.log("Detalles de la persona 1:", persona1);
console.log("Detalles de la persona 2:", persona2);