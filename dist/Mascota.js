"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Mascota {
    constructor(nombre, edad) {
        this.nombre = nombre;
        this.edad = edad;
    }
    saludar() {
        return `Hola , soy ${this.nombre}`;
    }
    cumplirAnios() {
        this.edad += 1;
    }
    mostrarEdad() {
        return ` Tengo ${this.edad} años`;
    }
}
exports.default = Mascota;
