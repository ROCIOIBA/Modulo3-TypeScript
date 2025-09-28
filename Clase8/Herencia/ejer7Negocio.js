/*Ejercicio 7: Herencia Múltiple Indirecta y Modificadores de Acceso  
Consigna: Define una clase base Negocio con un método protegido operar(). 
Define otra clase Consultoria que herede de Negocio y sobrescriba el método 
operar() para mostrar un mensaje sobre cómo opera el negocio de consultoría.*/


// Simulación de modificador "protected" usando convención y encapsulamiento

class Negocio {
  constructor(nombre) {
    this.nombre = nombre;
  }

  // Método "protegido" por convención (no se accede desde fuera)
  _operar() { // Método "protegido"
    return `${this.nombre} está operando como negocio genérico.`;
  }
}

// Clase derivada
class Consultoria extends Negocio {
  constructor(nombre, especialidad) {
    super(nombre);
    this.especialidad = especialidad;
  }

  // Sobrescribimos el método operar
  operar() {
    console.log(`${this.nombre} ofrece servicios de consultoría en ${this.especialidad}.`);
    console.log("Método heredado:", super._operar()); // Acceso indirecto al método "protegido"
  }
}

// Ejemplo de uso
const miConsultora = new Consultoria("Estrategia Global", "transformación digital");
miConsultora.operar();
// Intento de acceso directo al método "protegido" (no recomendado)
console.log(miConsultora._operar());

/*Llama directamente al método _operar() de la instancia miConsultora.

Como _operar() está definido en la clase base Negocio, y no fue sobrescrito en Consultoria,
 se ejecuta tal cual fue heredado.

El guion bajo (_) es solo una convención para indicar que el método es "protegido" o interno,
 pero JavaScript no impide su acceso*/