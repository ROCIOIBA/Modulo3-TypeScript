/*Ejercicio 5: Datos nulos y diferenciados 
Declara una variable de tipo string | null. Asigna inicialmente un valor de cadena, 
y luego cambia su valor a null. Imprime ambos estados en la consola, explicando 
el significado de null en TypeScript.*/

let variable: string | null = "Hola, soy una cadena";
console.log("Valor inicial:", variable);

variable = null;
console.log("Valor modificado:", variable);

/*
En TypeScript, null es un valor que representa la ausencia intencional de cualquier objeto o valor. 
Es diferente de undefined, que indica que una variable no ha sido asignada. 
Usar null puede ser útil para indicar que una variable debería tener un valor, pero no lo tiene en este momento.
*/