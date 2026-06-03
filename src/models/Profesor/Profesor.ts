import { Persona } from "../Persona/Persona";

export class Profesor extends Persona {
  materia: string;

  constructor(
    nombre: string,
    apellido: string,
    edad: number,
    fechaNacimiento: Date,
    dni: string,
    materia: string
  ) {
    super(nombre, apellido, edad, fechaNacimiento, dni);
    this.materia = materia;
  }

  override presentarse(): void {
    console.log(`Soy el profesor ${this.nombre} ${this.apellido} y dicto la materia ${this.materia}.`);
  }
}
