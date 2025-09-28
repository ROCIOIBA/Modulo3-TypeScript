/*Ejercicio 7: Tipos literales 
Usa un tipo literal para declarar una variable que solo acepte uno de los valores: 
"Lunes", "Martes", "Miércoles". Intenta asignar otros valores y observa el error en 
TypeScript.
*/

type DiaSemana = "Lunes" | "Martes" | "Miércoles";

let dia: DiaSemana;

dia = "Lunes"; // Correcto
dia = "Martes"; // Correcto
dia = "Miércoles"; // Correcto
// dia = "Jueves"; // Error: Type '"Jueves"' is not assignable to type 'DiaSemana'.

type Dia = "Lunes" | "Martes" | "Miércoles";

let diaActual: Dia = "Martes";
// diaActual = "Jueves"; ❌ Error: no permitido
console.log("Día:", diaActual);
// diaActual = "Viernes"; ❌ Error: no permitido