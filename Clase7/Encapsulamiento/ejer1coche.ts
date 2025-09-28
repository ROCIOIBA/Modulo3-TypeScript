/*1. Ejercicio de Coche 
Diseña una clase Coche que represente un vehículo. Esta clase debe tener 
propiedades privadas para marca, modelo, año, y kilometraje. Implementa 
métodos para encender el coche y realizar un viaje, que incrementen el 
kilometraje. Asegúrate de que el año no sea menor que 1886 (el año en que se 
inventó el coche) y que el kilometraje no pueda ser negativo. Si se intenta 
establecer un año o kilometraje no válido, imprime un mensaje indicando el 
error.*/ class Coche {
  private marca: string;
  private modelo: string;
  private añio: number;
  private kilometraje: number;

  constructor(marca: string, modelo: string, añio: number, kilometraje: number) {
    this.marca = marca;
    this.modelo = modelo;
    this.añio = añio; // Usar el setter para validar
    this.kilometraje = kilometraje; // Usar el setter para validar
  }

  // Getter y Setter para año con validación
  public getAño(): number {
    return this.añio;
  }

  public setAño(añio: number): void {
    if (añio >= 1886) {
      this.añio = añio;
    } else {
      console.error(" Error: El año no puede ser menor que 1886.");
    }
  }

  // Getter y Setter para kilometraje con validación
  public getKilometraje(): number {
    return this.kilometraje;
  }

  public setKilometraje(km: number): void {
    if (km >= 0) {
      this.kilometraje = km;
    } else {
      console.error(" Error: El kilometraje no puede ser negativo.");
    }
  }

  // Método para encender el coche
  public encender(): void {
    console.log(`🔑 El coche ${this.marca} ${this.modelo} está encendido.`);
  }

  // Método para realizar un viaje
  public viajar(distancia: number): void {
    if (distancia > 0) {
      this.kilometraje += distancia;
      console.log(` Has viajado ${distancia} km. Kilometraje total: ${this.kilometraje} km.`);
    } else {
      console.error(" Error: La distancia del viaje debe ser mayor que 0.");
    }
  }
}
const miCoche = new Coche("Toyota", "Corolla", 2020, 15000);
miCoche.encender();
miCoche.viajar(120);
miCoche.setAño(1800); // Error
miCoche.setKilometraje(-50); // Error
