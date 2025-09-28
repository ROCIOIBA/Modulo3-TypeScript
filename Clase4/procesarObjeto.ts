/*Actividad 7: Aserciones y genéricos con funciones y objetos 
Crea una función genérica llamada procesarObjeto que reciba un objeto 
genérico y: 
1. Use un bucle for...in para recorrer sus propiedades. 
2. Si el valor de una propiedad es una cadena de texto (string), conviértelo a 
minúsculas. 
3. Si es un número (number), elévalo al cuadrado. 
4. Si es un booleano, invierte su valor. 
Usa aserciones de tipo para realizar las transformaciones.*/

function procesarObjeto<T extends Record<string, unknown>>(obj: T): T {
  for (const clave in obj) {
    const valor = obj[clave];

    if (typeof valor === "string") {
      obj[clave] = (valor.toLowerCase() as unknown) as T[typeof clave];
    } else if (typeof valor === "number") {
      obj[clave] = ((valor * valor) as unknown) as T[typeof clave];
    } else if (typeof valor === "boolean") {
      obj[clave] = ((!valor) as unknown) as T[typeof clave];
    }
  }

  return obj;
}

const objetoEjemplo = {
  nombre: "TypeScript",
  version: 4.5,
  esGenial: true,
};

const objetoProcesado = procesarObjeto(objetoEjemplo);
console.log(objetoProcesado);





