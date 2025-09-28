/*jercicio 4: Comparación - Clases Abstractas vs Interfaces 
Crea una interfaz PagoOnline con un método procesarPago(). 
Crea una clase abstracta Pago con un método concreto validarMonto() y un 
método abstracto completarPago(). 
Implementa ambas estructuras en una clase concreta PagoConTarjeta. */


// Interfaz PagoOnline
interface PagoOnline {
  procesarPago(): void;
}

// Clase abstracta Pago
abstract class Pago {
  protected monto: number;

  constructor(monto: number) {
    this.monto = monto;
  }

  // Método concreto
  validarMonto(): boolean {
    return this.monto > 0;
  }

  // Método abstracto
  abstract completarPago(): void;
}

// Clase concreta que implementa ambas estructuras
class PagoConTarjeta extends Pago implements PagoOnline {
  private tarjeta: string;

  constructor(monto: number, tarjeta: string) {
    super(monto);
    this.tarjeta = tarjeta;
  }

  procesarPago(): void {
    if (this.validarMonto()) {
      console.log(`Procesando pago de $${this.monto} con tarjeta ${this.tarjeta}.`);
      this.completarPago();
    } else {
      console.log("Monto inválido. No se puede procesar el pago.");
    }
  }

  completarPago(): void {
    console.log("Pago completado exitosamente.");
  }
}

// Ejemplo de uso
const pago = new PagoConTarjeta(1500, "Visa");
pago.procesarPago();
