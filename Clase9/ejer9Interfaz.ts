/*Ejercicio 9: Implementación de Pac-Man con Herencia y Polimorfismo 
Crea un sistema que represente el juego Pac-Man utilizando clases. Define una 
clase Personaje que sirva como clase base para PacMan y Fantasma. Implementa 
métodos para moverse por el mapa y realizar acciones. Define una interfaz 
EntidadMovible que contenga el método moverse. Usa herencia para que Pac
Man y los fantasmas compartan el comportamiento de moverse y polimorfismo 
para que cada personaje pueda implementar su propio comportamiento de 
movimiento. */

interface EntidadMovible {
  moverse(): void;
}
abstract class Personaje implements EntidadMovible {
  protected nombre: string;
  protected posicion: [number, number]; // Coordenadas en el mapa

  constructor(nombre: string, posicionInicial: [number, number]) {
    this.nombre = nombre;
    this.posicion = posicionInicial;
  }

  abstract moverse(): void;

  realizarAccion(): void {
    console.log(`${this.nombre} realiza una acción en la posición ${this.posicion}`);
  }
}
class PacMan extends Personaje {
  private direccion: 'arriba' | 'abajo' | 'izquierda' | 'derecha';

  constructor(posicionInicial: [number, number]) {
    super("Pac-Man", posicionInicial);
    this.direccion = 'derecha';
  }

  moverse(): void {
    switch (this.direccion) {
      case 'arriba': this.posicion[1]--; break;
      case 'abajo': this.posicion[1]++; break;
      case 'izquierda': this.posicion[0]--; break;
      case 'derecha': this.posicion[0]++; break;
    }
    console.log(` ${this.nombre} se movió hacia ${this.direccion}. Nueva posición: ${this.posicion}`);
  }

  cambiarDireccion(nueva: typeof this.direccion): void {
    this.direccion = nueva;
  }
}
class Fantasma extends Personaje {
  private colores: string;

  constructor(nombre: string, posicionInicial: [number, number], colores: string) {
    super(nombre, posicionInicial);
    this.colores = colores;
  }

  moverse(): void {
    // Movimiento aleatorio
    const dx = Math.floor(Math.random() * 3) - 1; // -1, 0 o 1
    const dy = Math.floor(Math.random() * 3) - 1;
    this.posicion[0] += dx;
    this.posicion[1] += dy;
    console.log(`  ${this.nombre} (${this.colores}) se movió a ${this.posicion}`);
  }
}
const pacman = new PacMan([5, 5]);
pacman.moverse();
pacman.cambiarDireccion('arriba');
pacman.moverse();
pacman.realizarAccion();

const blinky = new Fantasma("Blinky", [2, 2], "rojo");
blinky.moverse();
blinky.realizarAccion();
