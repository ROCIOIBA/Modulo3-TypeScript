/*5. Banco: Transferencias Programadas 
Crea un sistema para gestionar cuentas bancarias en un banco. Cada cuenta 
debe tener un nombre del propietario, un saldo y un estado (activo o inactivo). 
Implementa las siguientes funciones: 
• Añadir una cuenta. 
• Realizar una transferencia entre cuentas después de un retraso de 8 
segundos utilizando setTimeout(). 
• Mostrar todas las cuentas. */

class CuentaBancaria {
  constructor(
    public propietario: string,
    private saldo: number,
    public estado: "activo" | "inactivo"
  ) {}

  public consultarSaldo(): number {
    return this.saldo;
  }

  public depositar(monto: number): void {
    if (this.estado === "activo") {
      this.saldo += monto;
    }
  }

  public retirar(monto: number): boolean {
    if (this.estado === "activo" && this.saldo >= monto) {
      this.saldo -= monto;
      return true;
    }
    return false;
  }

  public obtenerResumen(): string {
    return ` ${this.propietario} |  $${this.saldo} | Estado: ${this.estado}`;
  }
}
class Banco {
  private cuentas: CuentaBancaria[] = [];

  public agregarCuenta(cuenta: CuentaBancaria): void {
    this.cuentas.push(cuenta);
    console.log(`Cuenta agregada: ${cuenta.obtenerResumen()}`);
  }

  public mostrarCuentas(): void {
    console.log(" Cuentas registradas:");
    if (this.cuentas.length === 0) {
      console.log("No hay cuentas en el sistema.");
    } else {
      this.cuentas.forEach(c => console.log(c.obtenerResumen()));
    }
  }

  public transferir(
    desde: string,
    hacia: string,
    monto: number
  ): void {
    const origen = this.cuentas.find(c => c.propietario === desde);
    const destino = this.cuentas.find(c => c.propietario === hacia);

    if (!origen || !destino) {
      console.log(" Cuenta origen o destino no encontrada.");
      return;
    }

    console.log(` Transferencia de $${monto} de ${desde} a ${hacia} en 8 segundos...`);

    setTimeout(() => {
      if (origen.retirar(monto)) {
        destino.depositar(monto);
        console.log(` Transferencia completada: $${monto} de ${desde} a ${hacia}`);
      } else {
        console.log(` Transferencia fallida: saldo insuficiente o cuenta inactiva.`);
      }
    }, 8000);
  }
}
const banco = new Banco();

const cuenta1 = new CuentaBancaria("Mirta", 1000, "activo");
const cuenta2 = new CuentaBancaria("Lucía", 500, "activo");

banco.agregarCuenta(cuenta1);
banco.agregarCuenta(cuenta2);

banco.mostrarCuentas();

banco.transferir("Mirta", "Lucía", 300); // Se ejecuta en 8 segundos

banco.mostrarCuentas(); // Muestra el estado actual de las cuentas



