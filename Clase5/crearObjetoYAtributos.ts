/*Ejercicio 2: Creación de Objetos y Atributos 
1. Define un objeto que represente un libro con las siguientes propiedades: 
título, autor, y año de publicación. 
2. Crea una instancia de ese objeto y muestra sus propiedades en la consola. 
*/

const libro: { titulo: string; autor: string; anio: number } = {
  titulo: "El gran Gatsby",
  autor: "F. Scott Fitzgerald",
  anio: 1925,
};

console.log("Título:", libro.titulo);
console.log("Autor:", libro.autor);
console.log("Año de publicación:", libro.anio);
