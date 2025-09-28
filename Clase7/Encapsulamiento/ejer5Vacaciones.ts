/*5. Ejercicio de Vacaciones 
Desarrolla una clase Vacacion que tenga propiedades privadas para destino, 
duracion (en días) y presupuesto. Implementa getters y setters, asegurándote de 
que duracion no sea menor que 1 y presupuesto sea mayor que 0. */

class Vacacion {
  private _destino: string;
  private _duracion!: number;   // afirmación no nula
  private _presupuesto!: number; // afirmación no nula

  constructor(destino: string, duracion: number, presupuesto: number) {
    this._destino = destino;
    this.setDuracion(duracion);       // validación mediante setter
    this.setPresupuesto(presupuesto); // validación mediante setter
  }

  // Getter y Setter para destino
  public getDestino(): string {
    return this._destino;
  }

  public setDestino(destino: string): void {
    this._destino = destino;
  }

  // Getter y Setter para duración
  public getDuracion(): number {
    return this._duracion;
  }

  public setDuracion(dias: number): void {
    if (dias >= 1) {
      this._duracion = dias;
    } else {
      console.error(" Error: La duración debe ser de al menos 1 día.");
    }
  }

  // Getter y Setter para presupuesto
  public getPresupuesto(): number {
    return this._presupuesto;
  }

  public setPresupuesto(presupuesto: number): void {
    if (presupuesto > 0) {
      this._presupuesto = presupuesto;
    } else {
      console.error(" Error: El presupuesto debe ser mayor que 0.");
    }
  }
}


const viaje1 = new Vacacion("Bariloche", 7, 150000);
console.log(`Destino: ${viaje1.getDestino()}`);
console.log(`Duración: ${viaje1.getDuracion()} días`);
console.log(`Presupuesto: $${viaje1.getPresupuesto()}`);

viaje1.setDuracion(0);       //  Error
viaje1.setPresupuesto(-500); //  Error

const vacacion2 = new Vacacion("París", 7, 1500);