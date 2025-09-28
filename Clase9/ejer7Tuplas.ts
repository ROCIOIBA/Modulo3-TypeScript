/*Ejercicio 7: Uso de tuplas en una función genérica (Ejercicio Entrevista) 
Crea una función genérica que acepte una tupla con dos elementos de cualquier 
tipo y retorne una nueva tupla con los elementos invertidos. 
Para este ejercicio deben pensar mucho porque es para poner en juego la lógica 
de programacion */


function invertirTupla<T, U>(tupla: [T, U]): [U, T] {
  return [tupla[1], tupla[0]];
}

const tupla1: [number, string] = [42, "hola"];
const resultado1 = invertirTupla(tupla1); // ["hola", 42]

const tupla2: [boolean, { nombre: string }] = [true, { nombre: "Mirta" }];
const resultado2 = invertirTupla(tupla2); // [{ nombre: "Mirta" }, true]

const tupla3: [string, string[]] = ["curso", ["POO", "Node.js"]];
const resultado3 = invertirTupla(tupla3); // [["POO", "Node.js"], "curso"]
console.log(resultado1);
console.log(resultado2);
console.log(resultado3);
