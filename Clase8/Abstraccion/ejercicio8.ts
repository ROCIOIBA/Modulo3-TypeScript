/*Ejercicio 8: Sistema de Gestión de Cursos 
Crea un sistema que gestione cursos, profesores y estudiantes. Usa una clase 
abstracta Persona, clases concretas Estudiante y Profesor, y una clase Curso que 
contenga los estudiantes y el profesor. */


abstract class Persona {
  protected nombre: string;
  protected dni: string;

  constructor(nombre: string, dni: string) {
    this.nombre = nombre;
    this.dni = dni;
  }

  public abstract obtenerInformacion(): string;
}
class Estudiante extends Persona {
  private legajo: number;

  constructor(nombre: string, dni: string, legajo: number) {
    super(nombre, dni);
    this.legajo = legajo;
  }

  public obtenerInformacion(): string {
    return `🎓 Estudiante: ${this.nombre}, DNI: ${this.dni}, Legajo: ${this.legajo}`;
  }
}
class Profesor extends Persona {
  private especialidad: string;

  constructor(nombre: string, dni: string, especialidad: string) {
    super(nombre, dni);
    this.especialidad = especialidad;
  }

  public obtenerInformacion(): string {
    return ` Profesor: ${this.nombre}, DNI: ${this.dni}, Especialidad: ${this.especialidad}`;
  }
}
class Curso {
  private nombreCurso: string;
  private profesor: Profesor;
  private estudiantes: Estudiante[] = [];

  constructor(nombreCurso: string, profesor: Profesor) {
    this.nombreCurso = nombreCurso;
    this.profesor = profesor;
  }

  public agregarEstudiante(estudiante: Estudiante): void {
    this.estudiantes.push(estudiante);
    console.log(` Estudiante ${estudiante['nombre']} agregado al curso ${this.nombreCurso}`);
  }

  public mostrarInformacionCurso(): void {
    console.log(` Curso: ${this.nombreCurso}`);
    console.log(this.profesor.obtenerInformacion());
    console.log(" Estudiantes:");
    this.estudiantes.forEach(e => console.log(e.obtenerInformacion()));
  }
}
const profe = new Profesor("Bernardita Bauque", "12345678", "Back End con NodeJs");
const curso = new Curso("POO con TypeScript", profe);

const estudiante1 = new Estudiante("Mirta", "87654321", 1001);
const estudiante2 = new Estudiante("Lucía", "11223344", 1002);

curso.agregarEstudiante(estudiante1);
curso.agregarEstudiante(estudiante2);

curso.mostrarInformacionCurso();
