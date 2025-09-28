/*Ejercicio 7: Modificadores de Acceso 
1. Define una clase Coche con propiedades marca, modelo (públicas) y 
precio (privada). 
2. Implementa un método para mostrar la información del coche que acceda 
a las propiedades públicas y no a la privada directamente. 
¡Atención! Los siguientes ejercicios integran todos los 
conceptos. 
Para realizarlos deberán investigar un poco más. Por ejemplo, 
el concepto de super()*/
class Coche {
  public marca: string;
  public modelo: string;
  private precio: number;

  constructor(marca: string, modelo: string, precio: number) {
    this.marca = marca;
    this.modelo = modelo;
    this.precio = precio;
  }

  mostrarInformacion(): void {
    console.log(`Marca: ${this.marca}, Modelo: ${this.modelo}`);
  }
}

const auto = new Coche("Toyota", "Corolla", 25000);
auto.mostrarInformacion();
