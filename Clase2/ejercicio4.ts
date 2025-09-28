/*Ejercicio 4: Función que devuelve un objeto 
Consigna: Crea una función llamada crearLibro que acepte tres parámetros: 
titulo (string), autor (string) y paginas (number). La función debe devolver un 
objeto con esas propiedades. Luego, crea dos libros utilizando la función y 
muestra sus detalles en la consola.

*/ 
function crearLibro(titulo: string, autor: string, paginas: number) {
  return { titulo, autor, paginas };
}

let libro1 = crearLibro("El Principito", "Saint-Exupéry", 96);
let libro2 = crearLibro("Cien años de soledad", "García Márquez", 417);

console.log("Detalles del libro 1:", libro1);
console.log("Detalles del libro 2:", libro2);