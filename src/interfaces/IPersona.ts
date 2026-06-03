export interface IPersona<T> {
  nombre: T;
  apellido: T;
  edad: number;
  fechaNacimiento: Date;
  dni: T;

  presentarse(): void;
}
