class Mascota{
    nombre : string;
    edad : number;

    constructor(nombre: string, edad : number){
        this.nombre = nombre;
        this.edad = edad;
    }

    saludar(){
        return `Hola , soy ${this.nombre}`;
    }

    cumplirAnios(){
        this.edad +=1;
    }

    mostrarEdad(){
        return` Tengo ${this.edad} años`;
    }

}

export default Mascota;