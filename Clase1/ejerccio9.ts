/*Ejercicio 9: Comparaciones lógicas 
Declara dos variables booleanas y realiza una comparación lógica (como AND, 
OR). Imprime el resultado. */
let booleano1: boolean = true;
let booleano2: boolean = false;

console.log("Resultado de AND:", booleano1 && booleano2);
console.log("Resultado de OR:", booleano1 || booleano2);let tieneAcceso: boolean = true;
let esAdmin: boolean = false;

let puedeEntrar = tieneAcceso && esAdmin;
console.log("¿Puede entrar?", puedeEntrar);
let puedeVerContenido = tieneAcceso || esAdmin;
console.log("¿Puede ver contenido?", puedeVerContenido);