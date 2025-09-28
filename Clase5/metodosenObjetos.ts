/*Ejercicio 3: Métodos en Objetos 
1. Modifica el objeto del ejercicio anterior para que incluya un método 
llamado descripcion() que devuelva una descripción del libro. 
2. Llama al método y muestra el resultado en la consola. 
*/

const libro: { titulo: string; autor: string; anio: number; descripcion: () => string } = {
  titulo: "El gran Gatsby",
  autor: "F. Scott Fitzgerald",
  anio: 1925,
  descripcion: function () {
    return `${this.titulo} fue escrito por ${this.autor} en ${this.anio}.`;
  },
};

console.log(libro.descripcion());
