function prepararPedido(plato, tiempo, callback) {
  console.log(` Iniciando preparación de: ${plato}`);
  setTimeout(() => {
    console.log(` ${plato} está listo`);
    callback();
  }, tiempo);
}

// Función final que se ejecuta cuando todos los pedidos están listos
function todosLosPedidosCompletados() {
  console.log(" ¡Todos los pedidos han sido completados!");
}

// Controlador de pedidos
function gestionarPedidos() {
  prepararPedido("Pizza", 3000, () => {
    prepararPedido("Hamburguesa", 2000, () => {
      prepararPedido("Ensalada", 1000, () => {
        todosLosPedidosCompletados();
      });
    });
  });
}

// Ejecutar la simulación
gestionarPedidos();
