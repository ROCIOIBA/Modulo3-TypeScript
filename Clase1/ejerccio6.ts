/*Ejercicio 6: Uso de unknown 
Declara una variable de tipo unknown. Asigna diferentes tipos de valores a esta 
variable, y utiliza el operador typeof para verificar el tipo antes de imprimir los 
valores. */

let variable: unknown;

variable = 42;
if (typeof variable === "number") {
    console.log("Es un número:", variable);
}

variable = "Hola, soy una cadena";
if (typeof variable === "string") {
    console.log("Es una cadena:", variable);
}

variable = true;
if (typeof variable === "boolean") {
    console.log("Es un booleano:", variable);
}
 /*let dato: unknown;

dato = 100;
if (typeof dato === "number") {
  console.log("Número:", dato);
}

dato = "Texto";
if (typeof dato === "string") {
  console.log("Cadena:", dato);
}*/ 
