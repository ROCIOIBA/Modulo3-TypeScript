/*Ejercicio 1 – Encapsulamiento con Getter y Setter
Consigna: Crea una clase CuentaBancaria con una propiedad privada _saldo. 
Implementa un getter para consultar el saldo y un setter para depositar dinero (no puede ser un valor negativo). */
 

class CuentaBancaria {
    private _saldo: number;

    constructor(saldoInicial: number) {
        this._saldo = saldoInicial;
    }

    get saldo(): number {
        return this._saldo;
    }

    set saldo(valor: number) {
        if (valor < 0) {
            throw new Error("No se puede depositar un valor negativo.");
        }
        this._saldo += valor;
    }
}


// Ejemplo de uso

const cuenta = new CuentaBancaria(100000);
console.log("Saldo inicial:", cuenta.saldo); // Saldo inicial: 1000

cuenta.saldo = 50000; // Depósito
console.log("Saldo después del depósito:", cuenta.saldo); // Saldo después del depósito: 150000

try {
    cuenta.saldo = -200;
} catch (error) {
    if (error instanceof Error) {
        console.error(error.message); // No se puede depositar un valor negativo.
    } else {
        console.error(error); // Fallback in case it's not an Error
    }
}
