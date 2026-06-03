"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Profesor = void 0;
const Persona_1 = require("../Persona/Persona");
class Profesor extends Persona_1.Persona {
    constructor(nombre, apellido, edad, fechaNacimiento, dni, materia) {
        super(nombre, apellido, edad, fechaNacimiento, dni);
        this.materia = materia;
    }
    presentarse() {
        console.log(`Soy el profesor ${this.nombre} ${this.apellido} y dicto la materia ${this.materia}.`);
    }
}
exports.Profesor = Profesor;
