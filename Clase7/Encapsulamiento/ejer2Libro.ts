/*2. Ejercicio de Libro 
Crea una clase Libro que represente un libro en una biblioteca. Esta clase debe 
tener propiedades privadas para titulo, autor, anioPublicacion, y disponible. 
Implementa métodos para prestar y devolver el libro, asegurando que solo se 
pueda prestar si está disponible y que se pueda devolver solo si ha sido 
prestado. Imprime un mensaje en caso de que se intente realizar una acción no 
válida. */class Libro {
  private _titulo: string;
  private _autor: string;
  private _anioPublicacion: number;
  private _disponible: boolean;

  constructor(titulo: string, autor: string, anioPublicacion: number) {
    this._titulo = titulo;
    this._autor = autor;
    this._anioPublicacion = anioPublicacion;
    this._disponible = true; // por defecto, el libro está disponible
  }

  // Getters
  public getTitulo(): string {
    return this._titulo;
  }

  public getAutor(): string {
    return this._autor;
  }

  public getAnioPublicacion(): number {
    return this._anioPublicacion;
  }

  public estaDisponible(): boolean {
    return this._disponible;
  }

  // Método para prestar el libro
  public prestar(): void {
    if (this._disponible) {
      this._disponible = false;
      console.log(` El libro "${this._titulo}" ha sido prestado.`);
    } else {
      console.log(` El libro "${this._titulo}" no está disponible para préstamo.`);
    }
  }

  // Método para devolver el libro
  public devolver(): void {
    if (!this._disponible) {
      this._disponible = true;
      console.log(` El libro "${this._titulo}" Ha sido devuelto.`);
    } else {
      console.log(` El libro "${this._titulo}" Ya estaba disponible.`);
    }
  }
}
const libro1 = new Libro("Cien años de soledad", "Gabriel García Márquez", 1967);

libro1.prestar();   //  El libro ha sido prestado
libro1.prestar();   //  No está disponible
libro1.devolver();  // El libro ha sido devuelto
libro1.devolver();  //  Ya estaba disponible


const libro2 = new Libro("1984", "George Orwell", 1949);

libro2.prestar();   //  El libro ha sido prestado
libro2.prestar();   //  No está disponible
libro2.devolver();  // El libro ha sido devuelto
libro2.devolver();  //  Ya estaba disponible