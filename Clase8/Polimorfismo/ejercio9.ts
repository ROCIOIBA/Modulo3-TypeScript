/*Ejercicio 9: Encapsulamiento y Herencia con Protección de Datos 
Crea una clase CuentaBancaria con métodos para depositar y retirar dinero, 
pero protege el saldo para que solo pueda ser modificado dentro de la clase. 
Crea una subclase CuentaAhorros que agregue interés al saldo. */



// Clase base

class CuentaBancaria {
  private titular: string;
  private saldo: number;

  constructor(titular: string, saldoInicial: number = 0) {
    this.titular = titular;
    this.saldo = saldoInicial;
  }

  depositar(monto: number): void {
    if (monto <= 0) {
      console.log(" El monto a depositar debe ser mayor a cero.");
      return;
    }
    this.saldo += monto;
    console.log(` Depósito exitoso. Nuevo saldo: $${this.saldo}`);
  }

  retirar(monto: number): void {
    if (monto <= 0) {
      console.log(" El monto a retirar debe ser mayor a cero.");
      return;
    }
    if (monto > this.saldo) {
      console.log(" Fondos insuficientes.");
      return;
    }
    this.saldo -= monto;
    console.log(` Retiro exitoso. Nuevo saldo: $${this.saldo}`);
  }

  consultarSaldo(): number {
    return this.saldo;
  }

  mostrarInformacion(): void {
    console.log(` Titular: ${this.titular}`);
    console.log(` Saldo actual: $${this.consultarSaldo()}`);
  }
}
class CuentaAhorros extends CuentaBancaria {
  private tasaInteres: number; // Porcentaje anual

  constructor(titular: string, saldoInicial: number, tasaInteres: number) {
    super(titular, saldoInicial);
    this.tasaInteres = tasaInteres;
  }

  aplicarInteres(): void {
    const interes = this.consultarSaldo() * (this.tasaInteres / 100);
    this.depositar(interes);
    console.log(` Interés aplicado: $${interes.toFixed(2)} (${this.tasaInteres}%)`);
  }
}
const cuenta1 = new CuentaBancaria("Mirta Dev", 5000);
cuenta1.depositar(1500);
cuenta1.retirar(2000);
cuenta1.mostrarInformacion();

const cuenta2 = new CuentaAhorros("Mirta Ahorrista", 10000, 5);
cuenta2.aplicarInteres();
cuenta2.mostrarInformacion();
