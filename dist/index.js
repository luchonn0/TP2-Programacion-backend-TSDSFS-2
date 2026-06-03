"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Persona_1 = require("./models/Persona/Persona");
const Profesor_1 = require("./models/Profesor/Profesor");
const Alumno_1 = require("./models/Alumno/Alumno");
// ─── 1. Persona ────────────────────────────────────────────────────────────────
console.log("=== PERSONA ===");
const persona = new Persona_1.Persona("Carlos", "García", 35, new Date("1989-04-15"), "28.456.789");
persona.presentarse();
// ─── 2. Profesor ───────────────────────────────────────────────────────────────
console.log("\n=== PROFESOR ===");
const profesor = new Profesor_1.Profesor("María", "López", 45, new Date("1979-08-22"), "20.123.456", "Matemáticas");
profesor.presentarse();
// ─── 3. Alumno ─────────────────────────────────────────────────────────────────
console.log("\n=== ALUMNO ===");
const alumno = new Alumno_1.Alumno("Juan", "Martínez", 21, new Date("2003-11-10"), "44.789.123", "Ingeniería en Sistemas");
alumno.presentarse();
