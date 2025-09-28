/*Ejercicio 3: Encapsulamiento con Métodos Privados 
Crea una clase Banco con un saldo inicial privado. El saldo solo puede ser 
modificado a través de un método depositar y otro retirar, los cuales deben 
validar que la cantidad no sea negativa. Implementa métodos públicos para 
consultar el saldo. */



class Banco {
  // Propiedad privada
  private saldo: number;

  constructor(saldoInicial: number) {
    if (saldoInicial < 0) {
      throw new Error("El saldo inicial no puede ser negativo.");
    }
    this.saldo = saldoInicial;
  }

  // Método público para consultar el saldo
  public consultarSaldo(): number {
    return this.saldo;
  }

  // Método público para depositar dinero
  public depositar(cantidad: number): void {
    if (cantidad <= 0) {
      console.log(" La cantidad a depositar debe ser positiva.");
      return;
    }
    this.saldo += cantidad;
    console.log(`Depósito exitoso. Nuevo saldo: $${this.saldo}`);
  }

  // Método público para retirar dinero
  public retirar(cantidad: number): void {
    if (cantidad <= 0) {
      console.log(" La cantidad a retirar debe ser positiva.");
      return;
    }
    if (cantidad > this.saldo) {
      console.log(" Fondos insuficientes para realizar el retiro.");
      return;
    }
    this.saldo -= cantidad;
    console.log(` Retiro exitoso. Nuevo saldo: $${this.saldo}`);
  }
}
const cuenta = new Banco(1000);

cuenta.consultarSaldo();    
cuenta.depositar(500);        
cuenta.retirar(2000);         
cuenta.retirar(300);          
cuenta.depositar(-50);        
cuenta.retirar(-100);        