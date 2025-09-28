/*Ejercicio 11: Sistema de Reservas en una Peluquería con Herencia y 
Polimorfismo 
Crea un sistema de reservas para una peluquería. Define una clase Servicio con 
atributos comunes como nombre, duracion, y precio. Luego, crea clases 
concretas para diferentes servicios como CorteDeCabello y Manicura. 
Implementa una clase Cliente y una clase Reserva que asocie clientes con 
servicios. Usa polimorfismo para permitir la reserva de cualquier tipo de servicio 
y encapsulamiento para gestionar la disponibilidad de horarios. */

abstract class Servicio {
  constructor(
    public nombre: string,
    public duracion: number, // en minutos
    public precio: number
  ) {}

  abstract detalle(): string;
}
class CorteDeCabello extends Servicio {
  constructor() {
    super("Corte de Cabello", 30, 2500);
  }

  detalle(): string {
    return ` ${this.nombre} - ${this.duracion} min - $${this.precio}`;
  }
}

class Manicura extends Servicio {
  constructor() {
    super("Manicura", 45, 3000);
  }

  detalle(): string {
    return ` ${this.nombre} - ${this.duracion} min - $${this.precio}`;
  }
}
class Cliente {
  constructor(
    public nombre: string,
    public telefono: string
  ) {}
}
class Reserva {
  private static horariosReservados: Map<string, Reserva[]> = new Map();

  constructor(
    public cliente: Cliente,
    public servicio: Servicio,
    public fecha: string, // formato "YYYY-MM-DD"
    public hora: string   // formato "HH:mm"
  ) {
    if (!Reserva.horarioDisponible(fecha, hora)) {
      throw new Error(" Horario no disponible.");
    }
    Reserva.registrarReserva(this);
  }

  static horarioDisponible(fecha: string, hora: string): boolean {
    const reservasDelDia = Reserva.horariosReservados.get(fecha) || [];
    return !reservasDelDia.some(r => r.hora === hora);
  }

  static registrarReserva(reserva: Reserva): void {
    const reservasDelDia = Reserva.horariosReservados.get(reserva.fecha) || [];
    reservasDelDia.push(reserva);
    Reserva.horariosReservados.set(reserva.fecha, reservasDelDia);
    console.log(` Reserva confirmada: ${reserva.detalle()}`);
  }

  detalle(): string {
    return ` ${this.fecha} ${this.hora} - ${this.servicio.detalle()} para ${this.cliente.nombre}`;
  }

  static mostrarReservas(fecha: string): void {
    const reservas = Reserva.horariosReservados.get(fecha) || [];
    console.log(` Reservas para el ${fecha}:`);
    reservas.forEach(r => console.log(r.detalle()));
  }
}
const cliente1 = new Cliente("Mirta", "1122334455");
const cliente2 = new Cliente("Karina", "1199887766");

const servicio1 = new CorteDeCabello();
const servicio2 = new Manicura();

new Reserva(cliente1, servicio1, "2025-08-26", "10:00");
new Reserva(cliente2, servicio2, "2025-08-26", "11:00");

Reserva.mostrarReservas("2025-08-26");
