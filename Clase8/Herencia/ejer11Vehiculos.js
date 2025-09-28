/*Ejercicio 11: Sistema de Gestión de Vehículos 
Consigna: Crea una clase base Vehiculo con propiedades como marca, modelo, 
y un método detallesVehiculo(). Luego, crea dos clases derivadas: Automovil y 
Moto, cada una con propiedades adicionales y sobrescribiendo el método 
detallesVehiculo(). 
Crea también una interfaz Mantenimiento que tenga el método 
calcularCostoMantenimiento(). Ambas clases derivadas deben implementar esta 
interfaz, pero con lógicas distintas para calcular el costo del mantenimiento.*/ 


// Simulación de interfaz Mantenimiento

// throw lanza una excepción (detiene la ejecución y muestra un error).

// new Error(...) crea un objeto de error con un mensaje personalizado.

class Mantenimiento {
  calcularCostoMantenimiento() {
    throw new Error("Método calcularCostoMantenimiento() debe ser implementado");
  }
}

// Clase base Vehiculo
class Vehiculo {
  constructor(marca, modelo) {
    this._marca = marca;
    this._modelo = modelo;
  }

  detallesVehiculo() {
    return `Vehículo: ${this._marca} ${this._modelo}`;
  }
}

// Clase derivada: Automóvil
class Automovil extends Vehiculo {
  constructor(marca, modelo, puertas) {
    super(marca, modelo);
    this._puertas = puertas;
  }

  detallesVehiculo() {
    return `${super.detallesVehiculo()}, Puertas: ${this._puertas}`;
  } //super se refiere a la clase padre desde la cual se está heredando. 
  // Te permite acceder a métodos o propiedades definidos en esa clase base.

  calcularCostoMantenimiento() {
    return 50000 + this._puertas * 300; // ejemplo: más puertas, más costo
  }
}

// Clase derivada: Moto
class Moto extends Vehiculo {
  constructor(marca, modelo, cilindrada) {
    super(marca, modelo);
    this._cilindrada = cilindrada;
  }

  detallesVehiculo() {
    return `${super.detallesVehiculo()}, Cilindrada: ${this._cilindrada}cc`;
  }

  calcularCostoMantenimiento() {
    return 20000 + this._cilindrada * 0.5; // ejemplo: más cilindrada, más costo
  }
}

// Ejemplo de uso
const auto = new Automovil("Toyota", "Corolla", 4);
const moto = new Moto("Yamaha", "FZ", 150);

console.log(auto.detallesVehiculo());
console.log("Costo mantenimiento: $" + auto.calcularCostoMantenimiento());

console.log(moto.detallesVehiculo());
console.log("Costo mantenimiento: $" + moto.calcularCostoMantenimiento());
