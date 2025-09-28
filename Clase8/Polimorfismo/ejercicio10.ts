/*Ejercicio 10: Polimorfismo y Sobreescritura Compleja con Interacción entre Clases 
Crea una clase Cliente que pueda asociarse a una CuentaBancaria. Crea 
diferentes tipos de clientes, como ClienteVIP que tiene beneficios adicionales. 
Cada tipo de cliente puede realizar depósitos y retiros, pero los clientes VIP 
pueden retirar sin comisiones*/

// Clase base

class CuentaBancaria {
  private saldo: number;

  constructor(saldoInicial: number = 0) {
    this.saldo = saldoInicial;
  }

  depositar(monto: number): void {
    if (monto <= 0) {
      console.log(" Monto inválido para depósito.");
      return;
    }
    this.saldo += monto;
    console.log(` Depósito: $${monto}. Saldo actual: $${this.saldo}`);
  }

  retirar(monto: number): boolean {
    if (monto <= 0) {
      console.log(" Monto inválido para retiro.");
      return false;
    }
    if (monto > this.saldo) {
      console.log(" Fondos insuficientes.");
      return false;
    }
    this.saldo -= monto;
    console.log(` Retiro: $${monto}. Saldo restante: $${this.saldo}`);
    return true;
  }

  consultarSaldo(): number {
    return this.saldo;
  }
}

// Clase Cliente

class Cliente {
  protected nombre: string;
  protected cuenta: CuentaBancaria;

  constructor(nombre: string, cuenta: CuentaBancaria) {
    this.nombre = nombre;
    this.cuenta = cuenta;
  }

  depositar(monto: number): void {
    console.log(` ${this.nombre} realiza un depósito.`);
    this.cuenta.depositar(monto);
  }

  retirar(monto: number): void {
    const comision = 50;
    const total = monto + comision;
    console.log(` ${this.nombre} realiza un retiro con comisión de $${comision}.`);
    const exito = this.cuenta.retirar(total);
    if (!exito) {
      console.log(" Retiro fallido.");
    }
  }

  mostrarSaldo(): void {
    console.log(` Saldo de ${this.nombre}: $${this.cuenta.consultarSaldo()}`);
  }
}

// Clase ClienteVIP

class ClienteVIP extends Cliente {
  constructor(nombre: string, cuenta: CuentaBancaria) {
    super(nombre, cuenta);
  }

  // Sobrescribimos el método retirar sin comisión

  retirar(monto: number): void {
    console.log(` ${this.nombre} (VIP) realiza un retiro sin comisión.`);
    const exito = this.cuenta.retirar(monto);
    if (!exito) {
      console.log(" Retiro fallido.");
    }
  }
}


const cuentaNormal = new CuentaBancaria(1000);
const cuentaVip = new CuentaBancaria(5000);

const cliente1 = new Cliente("Mirta Cliente", cuentaNormal);
const cliente2 = new ClienteVIP("Mirta VIP", cuentaVip);

cliente1.depositar(500);
cliente1.retirar(400); // Aplica comisión
cliente1.mostrarSaldo();

cliente2.depositar(1000);
cliente2.retirar(400); // Sin comisión
cliente2.mostrarSaldo();
