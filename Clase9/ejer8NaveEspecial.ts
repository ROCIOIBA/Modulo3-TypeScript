/*Ejercicio 8: Sistema de Nave Espacial con Gestión de Recursos 
Crea un sistema para gestionar una nave espacial en una misión de recolección 
de recursos en diferentes planetas. Define una clase NaveEspacial con atributos 
como combustible y capacidadDeCarga. Implementa métodos para viajar entre 
planetas, recolectar recursos (oxígeno, minerales, agua), y gestionar el 
combustible. Usa tuplas para representar las coordenadas espaciales de los 
planetas y una interfaz para los tipos de recursos recolectados. */

interface Recursos {
  oxigeno: number;
  minerales: number;
  agua: number;
}
type Coordenadas = [number, number, number]; // Tupla de 3D

class NaveEspacial {
  private combustible: number;
  private capacidadDeCarga: number;
  private cargaActual: Recursos;
  private posicionActual: Coordenadas;

  constructor(combustibleInicial: number, capacidadDeCarga: number) {
    this.combustible = combustibleInicial;
    this.capacidadDeCarga = capacidadDeCarga;
    this.cargaActual = { oxigeno: 0, minerales: 0, agua: 0 };
    this.posicionActual = [0, 0, 0]; // Punto de partida
  }

  // Método para viajar entre planetas
  viajarA(destino: Coordenadas): void {
    const distancia = this.calcularDistancia(destino);
    const consumo = distancia * 0.5;

    if (this.combustible < consumo) {
      console.log(" Combustible insuficiente para viajar.");
      return;
    }

    this.combustible -= consumo;
    this.posicionActual = destino;
    console.log(` Viajaste a ${destino}. Combustible restante: ${this.combustible.toFixed(2)}`);
  }

  // Método para recolectar recursos
  recolectar(recursos: Recursos): void {
    const cargaTotal = recursos.oxigeno + recursos.minerales + recursos.agua;
    const cargaActualTotal = this.cargaActual.oxigeno + this.cargaActual.minerales + this.cargaActual.agua;

    if (cargaActualTotal + cargaTotal > this.capacidadDeCarga) {
      console.log(" Capacidad de carga excedida.");
      return;
    }

    this.cargaActual.oxigeno += recursos.oxigeno;
    this.cargaActual.minerales += recursos.minerales;
    this.cargaActual.agua += recursos.agua;

    console.log(" Recursos recolectados:", this.cargaActual);
  }

  // Método para consultar estado
  estado(): void {
    console.log(" Estado de la nave:");
    console.log("Posición:", this.posicionActual);
    console.log("Combustible:", this.combustible);
    console.log("Carga:", this.cargaActual);
  }

  // Método privado para calcular distancia espacial
  private calcularDistancia(destino: Coordenadas): number {
    const [x1, y1, z1] = this.posicionActual;
    const [x2, y2, z2] = destino;
    return Math.sqrt((x2 - x1)**2 + (y2 - y1)**2 + (z2 - z1)**2);
  }
}
const nave = new NaveEspacial(100, 50);

nave.estado();

nave.viajarA([10, 5, 2]); // Consume combustible
nave.recolectar({ oxigeno: 10, minerales: 15, agua: 5 }); // Recolecta recursos
nave.estado();
nave.viajarA([20, 15, 10]); // Otro viaje




/*Encapsulamiento: atributos privados como combustible y cargaActual.

Interfaces: para definir la estructura de los recursos.

Tuplas: para representar coordenadas espaciales.

Validaciones: de combustible y capacidad de carga.

Lógica espacial: cálculo de distancia en 3D.*/