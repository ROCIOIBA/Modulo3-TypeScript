Actividades de Herencia:  
Ejercicio 7: Herencia Múltiple Indirecta y Modificadores de Acceso  
Consigna: Define una clase base Negocio con un método protegido operar(). 
Define otra clase Consultoria que herede de Negocio y sobrescriba el método 
operar() para mostrar un mensaje sobre cómo opera el negocio de consultoría. 
Ejercicio 8: Sistema de Reserva de Hotel 
Consigna: Crea un sistema para gestionar las reservas de un hotel. Define una 
clase base Cliente con propiedades privadas como nombre, numeroHabitacion, 
y un método reservar(). Luego, crea dos clases derivadas ClientePremium y 
ClienteCorporativo que sobrescriban el método reservar() para añadir 
funcionalidades adicionales. 
Adicionalmente, crea una interfaz Beneficios con un método accederBeneficios(). 
Ambas clases derivadas deben implementar esta interfaz. En la clase 
ClientePremium, el cliente podrá acceder al spa y desayuno gratis, y en la clase 
ClienteCorporativo, el cliente podrá acceder a salas de reuniones y descuentos. 
Ejercicio 9: Sistema de Tienda en Línea 
Consigna: Desarrolla un sistema para una tienda en línea. Crea una clase base 
Producto que tenga propiedades como nombre, precio, y un método 
detallesProducto(). Luego, crea dos clases derivadas: Electronico y Ropa, ambas 
deben sobrescribir el método detallesProducto() con información más 
específica. 
Crea una interfaz Envio que defina el método calcularEnvio(). La clase 
Electronico debe implementar esta interfaz y el cálculo del envío será un 10% 
del precio del producto. 
Ejercicio 10: Sistema de Gestión de Empleados 
Consigna: Crea una clase base Empleado con propiedades protegidas nombre y 
salario, y un método calcularSalario(). Crea dos clases derivadas 
EmpleadoTiempoCompleto y EmpleadoMedioTiempo. Ambas clases deben 
sobrescribir el método calcularSalario() con sus propias lógicas (empleados de 
tiempo completo tienen un salario fijo, mientras que los empleados de medio 
tiempo cobran por hora). 
Además, crea una interfaz BeneficiosLaborales que tenga el método 
calcularBeneficios(). Solo los empleados de tiempo completo implementarán 
esta interfaz. 
Ejercicio 11: Sistema de Gestión de Vehículos 
Consigna: Crea una clase base Vehiculo con propiedades como marca, modelo, 
y un método detallesVehiculo(). Luego, crea dos clases derivadas: Automovil y 
Moto, cada una con propiedades adicionales y sobrescribiendo el método 
detallesVehiculo(). 
Crea también una interfaz Mantenimiento que tenga el método 
calcularCostoMantenimiento(). Ambas clases derivadas deben implementar esta 
interfaz, pero con lógicas distintas para calcular el costo del mantenimiento.