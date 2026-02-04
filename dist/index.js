"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Mascota_1 = __importDefault(require("./Mascota"));
const a = 5;
const b = 7;
//const suma = (a,b) => a+b; -> Js
//De flecha
const suma = (a, b) => {
    return a + b;
};
const resultado = suma(5, 10);
//console.log(resultado);  
//Importar Clase Mascota 
// Objeto 1
const mascota1 = new Mascota_1.default("Scooby-Doo", 2);
// Objeto 2
const mascota2 = new Mascota_1.default("Garfield", 5);
//Funcionamiento
console.log(mascota1.saludar());
console.log(mascota1.mostrarEdad());
mascota1.cumplirAnios();
console.log("Edad en un año");
console.log(mascota1.mostrarEdad());
console.log("");
console.log(mascota2.saludar());
console.log(mascota2.mostrarEdad());
mascota2.cumplirAnios();
console.log("Edad en un año");
console.log(mascota2.mostrarEdad());
