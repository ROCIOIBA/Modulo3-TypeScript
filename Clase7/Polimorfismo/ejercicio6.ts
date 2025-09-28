/*Ejercicio 6: Herencia Múltiple Simulada con Interfaces 
Crea dos interfaces, Volador y Nadador, con métodos volar y nadar, 
respectivamente. Implementa ambas interfaces en una clase Pato. Demuestra 
cómo una clase puede "heredar" múltiples comportamientos usando interfaces.*/
// Interface Volador
interface Volador {
  volar(): void;
}

// Interface Nadador
interface Nadador {
  nadar(): void;
}
class Pato implements Volador, Nadador {
  private nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  public volar(): void {
    console.log(` El pato ${this.nombre} está volando por el cielo.`);
  }

  public nadar(): void {
    console.log(`El pato ${this.nombre} está nadando en el lago.`);
  }
}
const patoJuan = new Pato("Juanito");

patoJuan.volar();
patoJuan.nadar();
