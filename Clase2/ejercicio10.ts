/*Ejercicio 10: Funciones y arrays de objetos 
Consigna: Crea una función llamada listarLibros que acepte un array de objetos 
libro, donde cada libro tiene las propiedades titulo (string) y autor (string). La 
función debe recorrer el array y mostrar los detalles de cada libro en la consola.
*/

function listarLibros(libros: { titulo: string; autor: string }[]): void {
  libros.forEach(libro => {
    console.log(`Título: ${libro.titulo}, Autor: ${libro.autor}`);
  });
}

const misLibros = [
  { titulo: "1984", autor: "George Orwell" },
  { titulo: "El Principito", autor: "Antoine de Saint-Exupéry" },
  { titulo: "Cien años de soledad", autor: "Gabriel García Márquez" }
];

listarLibros(misLibros);
