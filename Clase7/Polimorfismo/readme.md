Actividades de Polimorfismo: 
Ejercicio 1: Polimorfismo con Sobrecarga de Funciones (Tiempo de Compilación) 
Implementa una clase Calculadora que tenga un método sumar. El método debe 
estar sobrecargado para permitir la suma de: 
 Dos números enteros. 
 Tres números enteros. 
 Dos cadenas, concatenando las dos cadenas. 
Ejercicio 2: Polimorfismo con Sobreescritura de Métodos (Tiempo de Ejecución) 
Crea una jerarquía de clases de Vehiculo con dos clases derivadas: Coche y 
Moto. Cada clase debe sobrescribir el método arrancar de la clase base para 
proporcionar una implementación específica de cómo arrancar. 
Ejercicio 3: Encapsulamiento con Métodos Privados 
Crea una clase Banco con un saldo inicial privado. El saldo solo puede ser 
modificado a través de un método depositar y otro retirar, los cuales deben 
validar que la cantidad no sea negativa. Implementa métodos públicos para 
consultar el saldo. 
Ejercicio 4: Abstracción con Clases Abstractas 
Implementa una clase abstracta DispositivoElectronico con métodos abstractos 
encender y apagar. Crea dos clases concretas Televisor y Radio, que 
sobrescriban estos métodos. 
Ejercicio 5: Uso de Interfaces para Polimorfismo 
Crea una interfaz Empleado con un método trabajar. Implementa esta interfaz 
en clases Programador y Disenador, donde cada clase debe implementar el 
método con su propia lógica. Luego, crea una función que reciba un objeto de 
tipo Empleado y llame a su método trabajar. 
Ejercicio 6: Herencia Múltiple Simulada con Interfaces 
Crea dos interfaces, Volador y Nadador, con métodos volar y nadar, 
respectivamente. Implementa ambas interfaces en una clase Pato. Demuestra 
cómo una clase puede "heredar" múltiples comportamientos usando interfaces.