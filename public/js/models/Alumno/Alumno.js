"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Alumno = void 0;
const Persona_1 = require("../Persona/Persona");
class Alumno extends Persona_1.Persona {
    constructor(nombre, apellido, edad, fechaNacimiento, dni, carrera) {
        super(nombre, apellido, edad, fechaNacimiento, dni);
        this.carrera = carrera;
    }
    presentarse() {
        console.log(`Soy el alumno ${this.nombre} ${this.apellido} y estudio la carrera ${this.carrera}.`);
    }
}
exports.Alumno = Alumno;
