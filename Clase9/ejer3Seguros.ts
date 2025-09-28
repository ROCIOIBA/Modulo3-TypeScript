/*3. Compañía de Seguros: Renovación Automática de Pólizas 


Desarrolla un sistema que gestione las pólizas de seguros de una compañía. 
Cada póliza debe tener un identificador, nombre del cliente, monto asegurado y 
una fecha de renovación. Implementa las siguientes funciones: 
• Añadir una póliza. 
• Programar la renovación de la póliza utilizando setTimeout(). 
• Mostrar todas las pólizas activas. */

class Poliza {
  constructor(
    public id: number,
    public cliente: string,
    private montoAsegurado: number,
    private fechaRenovacion: Date
  ) {}

  public renovar(): void {
    setTimeout(() => {
      const nuevaFecha = new Date();
      nuevaFecha.setFullYear(nuevaFecha.getFullYear() + 1);
      this.fechaRenovacion = nuevaFecha;
      console.log(` Póliza ${this.id} renovada. Nueva fecha: ${this.fechaRenovacion.toDateString()}`);
    }, 3000);
  }

  public obtenerResumen(): string {
    return `ID: ${this.id}, Cliente: ${this.cliente}, Monto: $${this.montoAsegurado}, Renovación: ${this.fechaRenovacion.toDateString()}`;
  }
}
class CompaniaSeguros {
  private polizas: Poliza[] = [];

  public agregarPoliza(poliza: Poliza): void {
    this.polizas.push(poliza);
    console.log(` Póliza agregada: ${poliza.obtenerResumen()}`);
  }

  public mostrarPolizasActivas(): void {
    console.log(" Pólizas activas:");
    if (this.polizas.length === 0) {
      console.log("No hay pólizas registradas.");
    } else {
      this.polizas.forEach(p => console.log(p.obtenerResumen()));
    }
  }

  public renovarPolizaPorId(id: number): void {
    const poliza = this.polizas.find(p => p.id === id);
    if (poliza) {
      console.log(`  Renovando póliza ${id} en 3 segundos...`);
      poliza.renovar();
    } else {
      console.log(`  No se encontró la póliza con ID ${id}`);
    }
  }
}
const aseguradora = new CompaniaSeguros();

const poliza1 = new Poliza(101, "Mirta", 500000, new Date("2025-08-24"));
const poliza2 = new Poliza(102, "Lucía", 750000, new Date("2025-09-01"));

aseguradora.agregarPoliza(poliza1);
aseguradora.agregarPoliza(poliza2);

aseguradora.mostrarPolizasActivas();

aseguradora.renovarPolizaPorId(101); // Se renovará en 3 segundos
