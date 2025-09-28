/*Ejercicio 9: Funciones con retorno void y manipulación de objetos 
Consigna: Crea un objeto llamado coche con las propiedades marca, modelo, y 
encendido (booleano). Define una función encenderCoche que acepte el objeto 
coche y cambie el valor de encendido a true. Muestra el estado del coche en la 
consola antes y después de llamar a la función.

*/



let coche = {
  marca: "Toyota",
  modelo: "Corolla",
  encendido: false
};

function encenderCoche(c: typeof coche): void {
  c.encendido = true;
}

console.log("Antes:", coche);
encenderCoche(coche);
console.log("Después:", coche);
