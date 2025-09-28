/*Ejercicio 11: Sistema de Gestión de Vehículos 
Consigna: Crea una clase base Vehiculo con propiedades como marca, modelo, 
y un método detallesVehiculo(). Luego, crea dos clases derivadas: Automovil y 
Moto, cada una con propiedades adicionales y sobrescribiendo el método 
detallesVehiculo(). 
Crea también una interfaz Mantenimiento que tenga el método 
calcularCostoMantenimiento(). Ambas clases derivadas deben implementar esta 
interfaz, pero con lógicas distintas para calcular el costo del mantenimiento.*/

/*Una interfaz es una especie de contrato que define qué métodos o propiedades debe tener una clase, 
pero no define cómo se implementan. Es decir, obliga a cumplir una estructura, pero deja libre la lógica interna. */
// Interfaz Mantenimiento
interface Mantenimiento {
  calcularCostoMantenimiento(): number;
}

// Clase base Vehiculo
abstract class Vehiculo {
  constructor(protected marca: string, protected modelo: string) {}

  abstract detallesVehiculo(): string;
}

// Clase derivada: Automovil
class Automovil extends Vehiculo implements Mantenimiento {
  constructor(marca: string, modelo: string, private puertas: number) {
    super(marca, modelo);
  }

  detallesVehiculo(): string {
    return `Automóvil: ${this.marca} ${this.modelo}, Puertas: ${this.puertas}`;
  }

  calcularCostoMantenimiento(): number {
    return 50000 + this.puertas * 300;
  }
}

// Clase derivada: Moto
class Moto extends Vehiculo implements Mantenimiento {
  constructor(marca: string, modelo: string, private cilindrada: number) {
    super(marca, modelo);
  }

  detallesVehiculo(): string {
    return `Moto: ${this.marca} ${this.modelo}, Cilindrada: ${this.cilindrada}cc`;
  }

  calcularCostoMantenimiento(): number {
    return 20000 + this.cilindrada * 0.5;
  }
}

// Ejemplo de uso
const auto = new Automovil("Ford", "Focus", 4);
const moto = new Moto("Honda", "CBR", 600);

console.log(auto.detallesVehiculo());
console.log("Costo mantenimiento: $" + auto.calcularCostoMantenimiento());

console.log(moto.detallesVehiculo());
console.log("Costo mantenimiento: $" + moto.calcularCostoMantenimiento());
