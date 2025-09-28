
/*Ejercicio 6: Encapsulamiento en clases 
Crea una clase CuentaBancaria que tenga atributos privados como saldo y un 
método público para consultar el saldo y otro para depositar dinero. */


class CuentaBancaria {
  // Atributo privado
  #saldo: number;

  constructor(saldoInicial: number = 0) {
    this.#saldo = saldoInicial;
  }

  // Método público para consultar el saldo
  consultarSaldo(): number {
    return this.#saldo;
  }

  // Método público para depositar dinero
  depositar(monto: number): void {
    if (monto <= 0) {
      console.log("El monto debe ser mayor a cero.");
      return;
    }
    this.#saldo += monto;
    console.log(`Depósito exitoso. Nuevo saldo: $${this.#saldo}`);
  }
}
    const cuenta = new CuentaBancaria(1000);

console.log("Saldo actual:", cuenta.consultarSaldo()); // 1000

cuenta.depositar(500); // Depósito exitoso. Nuevo saldo: $1500
cuenta.depositar(-200); // El monto debe ser mayor a cero.

console.log("Saldo final:", cuenta.consultarSaldo()); // 1500

  