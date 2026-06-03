import { IPersona } from "../../interfaces/IPersona";

export class Persona implements IPersona<string> {
  nombre: string;
  apellido: string;
  edad: number;
  fechaNacimiento: Date;
  dni: string;

  constructor(
    nombre: string,
    apellido: string,
    edad: number,
    fechaNacimiento: Date,
    dni: string
  ) {
    this.nombre = nombre;
    this.apellido = apellido;
    this.edad = edad;
    this.fechaNacimiento = fechaNacimiento;
    this.dni = dni;
  }

  presentarse(): void {
    const fechaFormateada = this.fechaNacimiento.toLocaleDateString("es-AR");
    console.log(
      `Hola, mi nombre es ${this.nombre} ${this.apellido} y nací el ${fechaFormateada}.`
    );
  }
}
