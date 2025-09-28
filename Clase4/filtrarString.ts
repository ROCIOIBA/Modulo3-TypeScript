/*Actividad 6: Filtrar elementos de un arreglo genérico usando For...Of y 
Aserciones 
Crea una función genérica llamada filtrarElementos que reciba un arreglo de 
valores mixtos (por ejemplo, number | string | boolean). Usando un bucle for...of, 
filtra solo los valores que sean cadenas de texto (string). Utiliza aserciones de 
tipo para acceder a las propiedades específicas de string. */
/*
function filtrarElementos<T>(arreglo: T[]): string[] {
  const resultados: string[] = [];
  for (const elemento of arreglo) {
    if (typeof elemento === "string") {
      resultados.push(elemento);
    }
  }
  return resultados;
}

const elementosMixtos: (number | string | boolean)[] = [1, "dos", true, "cuatro", 5];
const soloStrings = filtrarElementos(elementosMixtos);
console.log("Elementos filtrados:", soloStrings);
*/

function filtrarElementos<T>(elementos: T[]): string[] {
  const resultado: string[] = [];

  for (const elemento of elementos) {
    if (typeof elemento === "string") {
      resultado.push((elemento as string).toUpperCase());
    }
  }

  return resultado;
}

const mezcla = [true, "hola", 42, "mundo", false];
console.log("Strings filtrados:", filtrarElementos(mezcla));
//console.log("Número convertido:", numero); // Aunque compila, cuidado: sigue siendo string internamente