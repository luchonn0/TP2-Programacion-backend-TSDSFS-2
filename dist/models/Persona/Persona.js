"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Persona = void 0;
class Persona {
    constructor(nombre, apellido, edad, fechaNacimiento, dni) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.edad = edad;
        this.fechaNacimiento = fechaNacimiento;
        this.dni = dni;
    }
    presentarse() {
        const fechaFormateada = this.fechaNacimiento.toLocaleDateString("es-AR");
        console.log(`Hola, mi nombre es ${this.nombre} ${this.apellido} y nací el ${fechaFormateada}.`);
    }
}
exports.Persona = Persona;
