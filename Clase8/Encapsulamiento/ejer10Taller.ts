/*10. Ejercicio de Taller de Reparaciones 
Diseña una clase Taller que tenga propiedades privadas para nombre, direccion, 
servicios (un array de objetos con nombreServicio, precio, y descripcion), y 
calificaciones (un array para almacenar las calificaciones de los clientes). 
Implementa métodos para agregar servicios, eliminar servicios, listar los 
servicios disponibles, agregar calificaciones y calcular el promedio de 
calificaciones. Si se intenta agregar un servicio con un precio negativo, imprime 
un mensaje informativo. También imprime un mensaje si se intenta agregar una 
calificación que no está entre 1 y 5.*/


// Definición del tipo Servicio

type Servicio = {
  nombreServicio: string;
  precio: number;
  descripcion: string;
};

// Clase Taller

class Taller {
  private nombre: string;
  private direccion: string;
  private servicios: Servicio[];
  private calificaciones: number[];

  constructor(nombre: string, direccion: string) {
    this.nombre = nombre;
    this.direccion = direccion;
    this.servicios = [];
    this.calificaciones = [];
  }

  // Método para agregar servicios

  agregarServicio(nombreServicio: string, precio: number, descripcion: string): void {
    if (precio < 0) {
      console.log(` No se puede agregar el servicio "${nombreServicio}" con precio negativo.`);
      return;
    }

    this.servicios.push({ nombreServicio, precio, descripcion });
    console.log(`Servicio "${nombreServicio}" agregado correctamente.`);
  }

  // Método para eliminar servicios
  eliminarServicio(nombreServicio: string): void {
    const index = this.servicios.findIndex(s => s.nombreServicio === nombreServicio);
    if (index === -1) {
      console.log(` El servicio "${nombreServicio}" no existe.`);
      return;
    }

    this.servicios.splice(index, 1);
    console.log(` Servicio "${nombreServicio}" eliminado.`);
  }

  // Método para listar servicios

  listarServicios(): void {
    console.log(` Servicios disponibles en el taller "${this.nombre}":`);
    if (this.servicios.length === 0) {
      console.log(" No hay servicios registrados.");
    } else {
      this.servicios.forEach((s, i) => {
        console.log(`${i + 1}. ${s.nombreServicio} - $${s.precio}\n   ${s.descripcion}`);
      });
    }
  }

  // Método para agregar calificaciones
  
  agregarCalificacion(valor: number): void {
    if (valor < 1 || valor > 5) {
      console.log(` La calificación debe estar entre 1 y 5. Valor recibido: ${valor}`);
      return;
    }

    this.calificaciones.push(valor);
    console.log(` Calificación ${valor} agregada.`);
  }

  // Método para calcular el promedio
  calcularPromedioCalificaciones(): number {
    if (this.calificaciones.length === 0) {
      console.log(" No hay calificaciones registradas.");
      return 0;
    }

    const suma = this.calificaciones.reduce((acc, val) => acc + val, 0);
    const promedio = suma / this.calificaciones.length;
    console.log(` Promedio de calificaciones: ${promedio.toFixed(2)}`);
    return promedio;
  }
}


// Ejemplo de uso

const miTaller = new Taller("Taller El Rayo", "Av. Mecánica 404");

miTaller.agregarServicio("Cambio de aceite", 3500, "Incluye filtro y revisión general");
miTaller.agregarServicio("Alineación", -1500, "Servicio de alineación de ruedas"); // Precio negativo

miTaller.listarServicios();

miTaller.eliminarServicio("Balanceo"); // No existe
miTaller.eliminarServicio("Cambio de aceite");

miTaller.listarServicios();

miTaller.agregarCalificacion(5);
miTaller.agregarCalificacion(3);
miTaller.agregarCalificacion(7); // Fuera de rango

miTaller.calcularPromedioCalificaciones();

