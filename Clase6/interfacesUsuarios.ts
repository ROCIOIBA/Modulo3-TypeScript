/*Ejercicio 3: Interfaces - Sistema de Gestión de Usuarios 
Crea una interfaz Usuario que tenga las propiedades: 
• nombre (obligatoria). 
• edad (opcional). 
• readonly id (solo lectura). 
Implementa esta interfaz en una clase UsuarioConcreto. Luego, intenta 
modificar la propiedad id para mostrar cómo se aplican las restricciones de solo 
lectura. */
 

//// Interfaz Usuario
interface Usuario {
  nombre: string;
  edad?: number;
  readonly id: string;
}

// Clase que implementa la interfaz Usuario
class UsuarioConcreto implements Usuario {
  nombre: string;
  edad?: number; // Propiedad opcional, puede omitirse.
  readonly id: string; //readonly: impide modificar la propiedad id después de su asignación.

  constructor(nombre: string, id: string, edad?: number) {
    this.nombre = nombre;
    this.id = id;
    //this.edad = edad;
  }

  mostrarInfo(): void {
    console.log(`Usuario: ${this.nombre}, ID: ${this.id}, Edad: ${this.edad ?? "No especificada"}`);
  }
}

// Ejemplo de uso
const usuario1 = new UsuarioConcreto("Zoe", "U123", 30);
usuario1.mostrarInfo();

// Intento de modificar la propiedad readonly
// usuario1.id = "U999"; // ❌ Error: Cannot assign to 'id' because it is a read-only property

// UsuarioConcreto: implementa la interfaz respetando sus restricciones.
