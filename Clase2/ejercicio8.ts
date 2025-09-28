/*Ejercicio 8: Funciones con diferentes tipos de retorno 
Consigna: Crea una función llamada calcularArea que acepte el tipo de figura 
("circulo" o "rectangulo") y luego acepte los parámetros necesarios para cada 
tipo de figura (radio para el círculo y largo y ancho para el rectángulo). La 
función debe retornar el área de la figura. Usa tipos específicos para cada caso.

*/

function calcularArea(figura: "circulo", radio: number): number;
function calcularArea(figura: "rectangulo", largo: number, ancho: number): number;
function calcularArea(figura: string, a: number, b?: number): number {
  if (figura === "circulo") {
    return Math.PI * a * a;
  } else if (figura === "rectangulo" && b !== undefined) {
    return a * b;
  }
  throw new Error("Figura no válida");
}

console.log("Área del círculo:", calcularArea("circulo", 3));
console.log("Área del rectángulo:", calcularArea("rectangulo", 4, 5));

