/*2. Florería: Envío Programado de Pedidos 
Crea un sistema que gestione el envío de pedidos de flores. Cada pedido debe 
contener el nombre del cliente, la cantidad de flores y el tipo de flores. 
Implementa las siguientes funciones: 
• Añadir un pedido. 
• Programar el envío de un pedido utilizando setTimeout() para simular un 
retraso de 5 segundos. 
• Mostrar todos los pedidos pendientes.*/

class Pedido {
  private static contador = 0;
  private id: number;
  private cliente: string;
  private cantidad: number;
  private tipo: string;

  constructor(cliente: string, cantidad: number, tipo: string) {
    this.id = ++Pedido.contador;
    this.cliente = cliente;
    this.cantidad = cantidad;
    this.tipo = tipo;
  }

  public getId(): number {
    return this.id;
  }

  public getCliente(): string {
    return this.cliente;
  }

  public getCantidad(): number {
    return this.cantidad;
  }

  public getTipo(): string {
    return this.tipo;
  }
}

class Floreria {
  private pedidos: Pedido[] = [];

  public agregarPedido(pedido: Pedido): void {
    this.pedidos.push(pedido);
  }

  public enviarPedido(id: number): void {
    const pedido = this.pedidos.find(p => p.getId() === id);
    if (pedido) {
      setTimeout(() => {
        console.log(`Pedido enviado: ${pedido.getCliente()} - ${pedido.getCantidad()} ${pedido.getTipo()}`);
        this.pedidos = this.pedidos.filter(p => p.getId() !== id);
      }, 5000);
    } else {
      console.log(`Pedido con ID ${id} no encontrado.`);
    }
  }

  public mostrarPedidosPendientes(): void {
    console.log("Pedidos pendientes:");
    this.pedidos.forEach(p => {
      console.log(`ID: ${p.getId()}, Cliente: ${p.getCliente()}, Cantidad: ${p.getCantidad()}, Tipo: ${p.getTipo()}`);
    });
  }
}

// Ejemplo de uso
const floreria = new Floreria();

const pedido1 = new Pedido("Juan", 10, "Rosas");
const pedido2 = new Pedido("María", 5, "Tulipanes");

floreria.agregarPedido(pedido1);
floreria.agregarPedido(pedido2);

floreria.mostrarPedidosPendientes();

floreria.enviarPedido(1);