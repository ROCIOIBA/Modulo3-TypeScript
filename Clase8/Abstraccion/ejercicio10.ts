/*Ejercicio 10: Sistema de Gestión de Biblioteca 
Crea un sistema para gestionar libros y miembros de una biblioteca. Usa una 
clase abstracta Publicacion, clases concretas Libro y Revista, y una clase 
Biblioteca que gestione el préstamo de publicaciones.*/

// Clase abstracta Publicacion
abstract class Publicacion {
  protected titulo: string;
  protected autor: string;

  constructor(titulo: string, autor: string) {
    this.titulo = titulo;
    this.autor = autor;
  }

  public getTitulo(): string {
    return this.titulo;
  }

  public getAutor(): string {
    return this.autor;
  }

  public abstract obtenerDescripcion(): string;
}

// Clase concreta libro
class Libro extends Publicacion {
  private numeroPaginas: number;

  constructor(titulo: string, autor: string, numeroPaginas: number) {
    super(titulo, autor);
    this.numeroPaginas = numeroPaginas;
  }

  public obtenerDescripcion(): string {
    return ` Libro: "${this.titulo}" de ${this.autor}, ${this.numeroPaginas} páginas.`;
  }
}

// clase concreta revista
class Revista extends Publicacion {
  private edicion: number;

  constructor(titulo: string, autor: string, edicion: number) {
    super(titulo, autor);
    this.edicion = edicion;
  }

  public obtenerDescripcion(): string {
    return ` Revista: "${this.titulo}" por ${this.autor}, edición Nº${this.edicion}.`;
  }
}


// Clase  miembro
class Miembro {
  private nombre: string;
  private publicacionesPrestadas: Publicacion[] = [];

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  public prestar(publicacion: Publicacion): void {
    this.publicacionesPrestadas.push(publicacion);
    console.log(` ${this.nombre} ha tomado prestado: ${publicacion.getTitulo()}`);
  }

  public mostrarPrestamos(): void {
    console.log(` Publicaciones prestadas a ${this.nombre}:`);
    this.publicacionesPrestadas.forEach(p => console.log(p.obtenerDescripcion()));
  }
}

// Clase  biblioteca
class Biblioteca {
  private publicaciones: Publicacion[] = [];
  private miembros: Miembro[] = [];

  public agregarPublicacion(p: Publicacion): void {
    this.publicaciones.push(p);
  }

  public registrarMiembro(m: Miembro): void {
    this.miembros.push(m);
  }

  public prestarPublicacion(titulo: string, miembro: Miembro): void {
    const publicacion = this.publicaciones.find(p => p.getTitulo() === titulo);
    if (publicacion) {
      miembro.prestar(publicacion);
    } else {
      console.log(` Publicación "${titulo}" no encontrada.`);
    }
  }

  public listarPublicaciones(): void {
    console.log(" Catálogo de publicaciones:");
    this.publicaciones.forEach(p => console.log(p.obtenerDescripcion()));
  }
}
const biblioteca = new Biblioteca();

const libro1 = new Libro("Cien años de soledad", "Gabriel García Márquez", 417);
const revista1 = new Revista("National Geographic", "Varios", 202);

const miembro1 = new Miembro("Lucía");

biblioteca.agregarPublicacion(libro1);
biblioteca.agregarPublicacion(revista1);
biblioteca.registrarMiembro(miembro1);

biblioteca.listarPublicaciones();
biblioteca.prestarPublicacion("Cien años de soledad", miembro1);
miembro1.mostrarPrestamos();
