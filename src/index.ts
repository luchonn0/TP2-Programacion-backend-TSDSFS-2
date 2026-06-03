import { Persona } from "./models/Persona/Persona";
import { Profesor } from "./models/Profesor/Profesor";
import { Alumno } from "./models/Alumno/Alumno";

// ─── 1. Persona ────────────────────────────────────────────────────────────────
console.log("=== PERSONA ===");
const persona = new Persona(
  "Carlos",
  "García",
  35,
  new Date("1989-04-15"),
  "28.456.789"
);
persona.presentarse();

// ─── 2. Profesor ───────────────────────────────────────────────────────────────
console.log("\n=== PROFESOR ===");
const profesor = new Profesor(
  "María",
  "López",
  45,
  new Date("1979-08-22"),
  "20.123.456",
  "Matemáticas"
);
profesor.presentarse();

// ─── 3. Alumno ─────────────────────────────────────────────────────────────────
console.log("\n=== ALUMNO ===");
const alumno = new Alumno(
  "Juan",
  "Martínez",
  21,
  new Date("2003-11-10"),
  "44.789.123",
  "Ingeniería en Sistemas"
);
alumno.presentarse();
