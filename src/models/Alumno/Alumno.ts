import { Persona } from "../Persona/Persona";

export class Alumno extends Persona {
  carrera: string;

  constructor(
    nombre: string,
    apellido: string,
    edad: number,
    fechaNacimiento: Date,
    dni: string,
    carrera: string
  ) {
    super(nombre, apellido, edad, fechaNacimiento, dni);
    this.carrera = carrera;
  }

  presentarse(): void {
    console.log(`Soy el alumno ${this.nombre} ${this.apellido} y estudio la carrera ${this.carrera}.`);
  }
}
