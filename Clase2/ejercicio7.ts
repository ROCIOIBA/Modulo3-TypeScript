/*Ejercicio 7: Función que modifica propiedades de un objeto 
Consigna: Crea una función llamada aumentarSalario que acepte un objeto 
empleado con las propiedades nombre (string) y salario (number), y un número 
que represente el porcentaje de aumento. La función debe aumentar el salario 
del empleado y devolver el nuevo salario. Muestra en la consola el resultado.

*/ 

function aumentarSalario(empleado: { nombre: string; salario: number }, porcentaje: number): number {
    empleado.salario += empleado.salario * (porcentaje / 100);
    return empleado.salario;
}

let empleado1 = { nombre: "Ariel", salario: 3000 };
let nuevoSalario = aumentarSalario(empleado1, 10);
console.log(`Nuevo salario de ${empleado1.nombre}:`, nuevoSalario);


let empleado2 = { nombre: "Alicia", salario: 4000 };
let nuevoSalario2 = aumentarSalario(empleado2, 15);
console.log(`Nuevo salario de ${empleado2.nombre}:`, nuevoSalario2);