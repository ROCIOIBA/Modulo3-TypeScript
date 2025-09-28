/*Ejercicio 7: Comparación Completa - Sistema de Transporte Público 
Diseña un sistema que combine interfaces y clases abstractas para gestionar un 
transporte público. 
 Crea una clase abstracta Transporte con un método abstracto mover(). 
 Define dos interfaces: 
o Electrico con el método cargarBateria(). 
o Combustible con el método llenarTanque(). 
 Implementa dos clases: 
o AutobusElectrico: Extiende de Transporte e implementa Electrico. 
o Taxi: Extiende de Transporte e implementa Combustible. */


abstract class Transporte {
  protected modelo: string;

  constructor(modelo: string) {
    this.modelo = modelo;
  }

  // Método abstracto que obliga a las subclases a implementarlo
  abstract mover(): void;
}
interface Electrico {
  cargarBateria(): void;
}

interface Combustible {
  llenarTanque(): void;
}
class AutobusElectrico extends Transporte implements Electrico {
  constructor(modelo: string) {
    super(modelo);
  }

  public mover(): void {
    console.log(`El autobús eléctrico ${this.modelo} se está desplazando lentamente.`);
  }

  public cargarBateria(): void {
    console.log(` Cargando batería del autobús ${this.modelo}...`);
  }
}
class Taxi extends Transporte implements Combustible {
  constructor(modelo: string) {
    super(modelo);
  }

  public mover(): void {
    console.log(` El taxi ${this.modelo} está circulando por la ciudad.`);
  }

  public llenarTanque(): void {
    console.log(` Llenando el tanque del taxi ${this.modelo}...`);
  }
}
const colectivo = new AutobusElectrico("EcoBus 3000");
colectivo.cargarBateria();
colectivo.mover();

const taxi = new Taxi("Toyota Etios");
taxi.llenarTanque();
taxi.mover();
