//Ejercício de código Javascript de Generation
//Creado por: Germán D Cruz G.
//Laboratorio Declarando Clases

// Ejercicio 1: Sistema básico de vehículos
// Crea un sistema de clases para representar diferentes tipos de vehículos. 
// Debes crear:
// 1. Una clase Vehiculo con propiedades: marca, modelo, año y un método obtenerDetalles() que devuelva un string con toda la información.
// 2. Una clase Coche que herede de Vehiculo y añada la propiedad numeroPuertas.
// 3. Una clase Moto que herede de Vehiculo y añada la propiedad cilindrada.
// Crea instancias de ambas clases hijas y muestra sus detalles.

//Clase base Vehiculo
//Define las propiedades comunes
class Vehiculo {
  constructor(marca, modelo, año) {
    this.marca = marca;
    this.modelo = modelo;
    this.año = año;
  }
  //El método obtenerDetalles devuelve la información del vehículo
  obtenerDetalles() {
    return `Marca: ${this.marca}, Modelo: ${this.modelo}, Año: ${this.año}`;
  }
}

//Clase hija Coche que hereda de Vehiculo y agrega nuevas propiedades
class Coche extends Vehiculo {
  constructor(marca, modelo, año, numeroPuertas) {
    super(marca, modelo, año); //Llama al constructor de Vehiculo
    this.numeroPuertas = numeroPuertas;
  }
  obtenerDetalles() {
    return `${super.obtenerDetalles()}, Puertas: ${this.numeroPuertas}`;
  }
}

//Clase hija Moto que hereda de Vehiculo y agrega nuevas propiedades
class Moto extends Vehiculo {
  constructor(marca, modelo, año, cilindrada) {
    super(marca, modelo, año); //Llama al constructor de Vehiculo
    this.cilindrada = cilindrada;
  }
  obtenerDetalles() {
    return `${super.obtenerDetalles()}, Cilindrada: ${this.cilindrada}cc`;
  }
}

//Crear instancias de las clases hijas
const coche1 = new Coche("Nissan", "Versa", 2019, 4);
const moto1 = new Moto("Suzuki", "GS-500", 2005, 487);

//Mostrar los detalles en consola
console.log(coche1.obtenerDetalles());
console.log(moto1.obtenerDetalles());