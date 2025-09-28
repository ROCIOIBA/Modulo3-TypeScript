/*9. Ejercicio de Playlist 
Diseña una clase Playlist que contenga propiedades privadas para nombre y 
canciones (un array de títulos de canciones). Implementa métodos para agregar 
canciones, eliminar canciones y listar todas las canciones en la playlist. 
Asegúrate de que se imprima un mensaje si se intenta agregar una canción 
vacía o eliminar una canción que no existe. */

// Clase Playlist

class Playlist {
  private nombre: string;
  private canciones: string[];

  constructor(nombre: string) {
    this.nombre = nombre;
    this.canciones = [];
  }

  // Método para agregar canciones

  agregarCancion(titulo: string): void {
    if (!titulo.trim()) {
      console.log(" No se puede agregar una canción vacía.");
      return;
    }

    this.canciones.push(titulo);
    console.log(` Canción "${titulo}" agregada a la playlist "${this.nombre}".`);
  }

  // Método para eliminar canciones

  eliminarCancion(titulo: string): void {
    const index = this.canciones.indexOf(titulo);
    if (index === -1) {
      console.log(` La canción "${titulo}" no existe en la playlist.`);
      return;
    }

    this.canciones.splice(index, 1);
    console.log(` Canción "${titulo}" eliminada de la playlist.`);
  }

  // Método para listar todas las canciones
  listarCanciones(): void {
    console.log(` Playlist: "${this.nombre}"`);
    if (this.canciones.length === 0) {
      console.log(` La playlist está vacía.`);
    } else {
      this.canciones.forEach((cancion, index) => {
        console.log(`${index + 1}. ${cancion}`);
      });
    }
  }
}
const miPlaylist = new Playlist("Favoritas de Mirta");

miPlaylist.agregarCancion("Imagine - John Lennon");
miPlaylist.agregarCancion("Bohemian Rhapsody - Queen");
miPlaylist.agregarCancion(""); // Canción vacía

miPlaylist.listarCanciones();

miPlaylist.eliminarCancion("Bohemian Rhapsody - Queen");
miPlaylist.eliminarCancion("Yesterday - The Beatles"); // No existe

miPlaylist.listarCanciones();

miPlaylist.agregarCancion("Hotel California - Eagles");
