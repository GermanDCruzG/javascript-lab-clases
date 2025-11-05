//Ejercício de código Javascript de Generation
//Creado por: Germán D Cruz G.
//Laboratorio Declarando Clases

// Ejercicio 5: Sistema de animales
// Modela un sistema de animales con:
// 1. Clase Animal con nombre, edad y método emitirSonido().
// 2. Clase Perro que herede de Animal y sobrescriba emitirSonido().
// 3. Clase Gato que herede de Animal y sobrescriba emitirSonido().
// Crea instancias y haz que emitan sonidos.

//Clase base Figura
//Define las propiedades comunes
class Animal {
  constructor(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
  }
    // Método general (se sobrescribe en las clases hijas)
  emitirSonido() {
    return `Nombre del animal: ${this.nombre}, Edad: ${this.edad}`;
  }
}

//Clase hija Perro hereda de Animal, elimina emitirSonido
class Perro extends Animal {
  constructor(nombre, edad, sonido) {
    super(nombre, edad); 
    this.sonido = sonido;
  }
    // Sobrescribe el método emitirSonido()
  emitirSonido() {
    return `Nombre del animal: ${this.nombre}, Edad: ${this.edad}, Sonido: ${this.sonido}`;
  }
}

//Clase hija Gato hereda de Animal, elimina emitirSonido
class Gato extends Animal {
  constructor(nombre, edad, sonido) {
    super(nombre, edad);
    this.sonido = sonido;
  }
      // Sobrescribe el método emitirSonido()
  emitirSonido() {
    return `Nombre del animal: ${this.nombre}, Edad: ${this.edad}, Sonido: ${this.sonido}`;
  }
}

//Crear instancias de cada clase
const animal1 = new Animal("Guarapo", 4);
const perro1 = new Perro("Pola", 6, "Guau");
const gato1 = new Gato("Guaro", 9, "Miau");

//Mostrar los resultados en consola
console.log(animal1.emitirSonido());
console.log(perro1.emitirSonido());
console.log(gato1.emitirSonido());