/*4. Ejercicio de Aviones 
Crea una clase Avion con propiedades privadas para el modelo, capacidad y 
velocidad. Implementa getters y setters para cada propiedad, asegurándote de 
validar que la capacidad no sea menor que 0 y que la velocidad no sea negativa. 
Nota sobre la inicialización de propiedades 
En la clase Avion, se debe utilizar el operador de afirmación no nula (!) en las 
propiedades _capacidad y _velocidad. Esto se hace para evitar un error de 
TypeScript que indica que estas propiedades no estaban inicializadas en el 
constructor. Este enfoque asegura que las propiedades serán asignadas 
adecuadamente en el constructor mediante el uso de los setters, manteniendo 
así la validación de los valores. Tener esto en cuenta para los demás ejercicios. */ 

class Avion {
  private _modelo: string;
  private _capacidad!: number; // afirmación no nula
  private _velocidad!: number; // afirmación no nula

  constructor(modelo: string, capacidad: number, velocidad: number) {
    this._modelo = modelo;
    this.setCapacidad(capacidad); // usamos setter para validar
    this.setVelocidad(velocidad); // usamos setter para validar
  }

  // Getter y Setter para modelo
  public getModelo(): string {
    return this._modelo;
  }

  public setModelo(modelo: string): void {
    this._modelo = modelo;
  }

  // Getter y Setter para capacidad
  public getCapacidad(): number {
    return this._capacidad;
  }

  public setCapacidad(capacidad: number): void {
    if (capacidad >= 0) {
      this._capacidad = capacidad;
    } else {
      console.error(" Error: La capacidad no puede ser menor que 0.");
    }
  }

  // Getter y Setter para velocidad
  public getVelocidad(): number {
    return this._velocidad;
  }

  public setVelocidad(velocidad: number): void {
    if (velocidad >= 0) {
      this._velocidad = velocidad;
    } else {
      console.error(" Error: La velocidad no puede ser negativa.");
    }
  }
}



const avion1 = new Avion("Boeing 747", 416, 900);
console.log(`Modelo: ${avion1.getModelo()}`);
console.log(`Capacidad: ${avion1.getCapacidad()}`);
console.log(`Velocidad: ${avion1.getVelocidad()} km/h`);

avion1.setCapacidad(-50); //  Error
avion1.setVelocidad(-200); //  Error

const avion2 = new Avion("Airbus A380", 555, 945);
console.log(`Modelo: ${avion2.getModelo()}`);
console.log(`Capacidad: ${avion2.getCapacidad()}`);
console.log(`Velocidad: ${avion2.getVelocidad()} km/h`);
