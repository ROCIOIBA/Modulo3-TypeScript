/*Ejercicio 2: Polimorfismo con Sobreescritura de Métodos (Tiempo de Ejecución) 
Crea una jerarquía de clases de Vehiculo con dos clases derivadas: Coche y 
Moto. Cada clase debe sobrescribir el método arrancar de la clase base para 
proporcionar una implementación específica de cómo arrancar. */// Clase base


class Vehiculo {
  public arrancar(): void {
    console.log("El vehículo está arrancando.");
  }
}

// Clase derivada Coche
class Coche extends Vehiculo {
  public override arrancar(): void {
    console.log("El coche está arrancando.");
  }
}

// Clase derivada Moto
class Moto extends Vehiculo {
  public override arrancar(): void {
    console.log("La moto está arrancando.");
  }
}

// Pruebas
const vehiculoGenerico = new Vehiculo();
vehiculoGenerico.arrancar(); 

const miCoche = new Coche();
miCoche.arrancar(); 

const miMoto = new Moto();
miMoto.arrancar(); 