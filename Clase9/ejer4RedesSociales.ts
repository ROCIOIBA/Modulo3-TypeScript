/*4. Redes Sociales: Notificaciones de Amigos 
Implementa un sistema de gestión de amigos en una red social. Cada amigo 
debe tener un nombre y un estado (en línea o fuera de línea). Utiliza un 
setInterval() para verificar el estado de los amigos cada 5 segundos y enviar una 
notificación si un amigo se pone en línea. */class Amigo {
  constructor(public nombre: string, public enLinea: boolean = false) {}

  // Simula que el amigo se conecta en un tiempo aleatorio
  simularConexion(): void {
    const tiempo = Math.floor(Math.random() * 15000) + 5000; // entre 5 y 20 seg
    setTimeout(() => {
      this.enLinea = true;
      console.log(`✅ ${this.nombre} ahora está en línea.`);
    }, tiempo);
  }
}
class RedSocial {
  private amigos: Amigo[] = [];
  private notificados: Set<string> = new Set();

  public agregarAmigo(amigo: Amigo): void {
    this.amigos.push(amigo);
    console.log(`👤 Amigo agregado: ${amigo.nombre}`);
  }

  public iniciarVerificacion(): void {
    setInterval(() => {
      this.amigos.forEach(amigo => {
        if (amigo.enLinea && !this.notificados.has(amigo.nombre)) {
          this.notificados.add(amigo.nombre);
          this.notificar(amigo.nombre);
        }
      });
    }, 5000);
  }

  private notificar(nombre: string): void {
    console.log(`🔔 Notificación: ¡${nombre} se ha conectado!`);
  }
}
const red = new RedSocial();

const amigo1 = new Amigo("Lucía");
const amigo2 = new Amigo("Tomás");
const amigo3 = new Amigo("Sofía");

red.agregarAmigo(amigo1);
red.agregarAmigo(amigo2);
red.agregarAmigo(amigo3);

amigo1.simularConexion();
amigo2.simularConexion();
amigo3.simularConexion();

red.iniciarVerificacion();




