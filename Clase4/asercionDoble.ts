/*Actividad 5: Usar aserciones dobles 
Crea una variable de tipo any y haz una conversión con aserciones dobles para 
convertirla en un number. Muestra el resultado. */


let valor: any = "42";
let numero = (valor as unknown) as number;

console.log("Número convertido:", numero); // Aunque compila, cuidado: sigue siendo string internamente
