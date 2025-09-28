/*Ejercicio 4: Abstracción con Clases Abstractas 
Implementa una clase abstracta DispositivoElectronico con métodos abstractos 
encender y apagar. Crea dos clases concretas Televisor y Radio, que 
sobrescriban estos métodos. */ // Clase abstracta
abstract class DispositivoElectronico {
  protected marca: string;

  constructor(marca: string) {
    this.marca = marca;
  }

  // Métodos abstractos
  abstract encender(): void;
  abstract apagar(): void;
}

// Clase concreta Televisor
class Televisor extends DispositivoElectronico {
  constructor(marca: string) {
    super(marca);
  }

  public encender(): void {
    console.log(`📺 El televisor ${this.marca} se ha encendido. Mostrando imagen...`);
  }

  public apagar(): void {
    console.log(`📴 El televisor ${this.marca} se ha apagado.`);
  }
}

// Clase concreta Radio
class Radio extends DispositivoElectronico {
  constructor(marca: string) {
    super(marca);
  }

  public encender(): void {
    console.log(` La radio ${this.marca} está encendida. Sintonizando estación...`);
  }

  public apagar(): void {
    console.log(` La radio ${this.marca} se ha apagado.`);
  }
}
const miTelevisor = new Televisor("Samsung");
miTelevisor.encender(); 
miTelevisor.apagar();   

const miRadio = new Radio("Sony");
miRadio.encender();     
miRadio.apagar();       
//const dispositivo = new DispositivoElectronico("Genérico"); // ❌ Error: No se puede instanciar una clase abstracta.