//Ejercício de código Javascript de Generation
//Creado por: Germán D Cruz G.
//Laboratorio Declarando Clases

// Ejercicio 4: Sistema de figuras geométricas
// Crea un sistema de clases para figuras geométricas:
// 1. Clase Figura con propiedad color y método area() que devuelve 0.
// 2. Clase Rectangulo que herede de Figura y añada base, altura. Sobrescribe area().
// 3. Clase Circulo que herede de Figura y añada radio. Sobrescribe area().
// Crea instancias y muestra sus áreas.

//Clase base Figura
//Define las propiedades comunes
class Figura {
  constructor(color) {
    this.color = color;
  }
    // Método general (se sobrescribe en las clases hijas)
  area() {
    return 0;
  }
    //El método area devuelve 0
  detallesFigura() {
    return `Figura de color: ${this.color}, Area: ${0}`;
  }
}

//Clase hija Rectangulo hereda de Figura, elimina area y agrega nuevas propiedades
class Rectangulo extends Figura {
  constructor(color, base, altura) {
    super(color); 
    this.base = base;
    this.altura = altura;
  }
    // Sobrescribe el método area()
  area() {
    return (this.base * this.altura);
  }
  detallesRectangulo() {
    return `Rectángulo de color: ${this.color}, Base: ${this.base}, Altura: ${this.altura}, Área: ${this.area()})`;
  }
}

//Clase hija Círculo hereda de Figura, elimina area y agrega nuevas propiedades
class Circulo extends Figura {
  constructor(color, radio) {
    super(color);
    this.radio = radio;
  }
      // Sobrescribe el método area()
  area() {
    return (this.radio * this.radio * Math.PI);
  }
  detallesCirculo() {
    return `Círculo de color: ${this.color}, Radio: ${this.radio}, Area: ${this.area().toFixed(2)}`;
  }
}

//Crear instancias de cada clase
const figura1 = new Figura("Rojo");
const rectangulo1 = new Rectangulo("Azul", 6, 8);
const circulo1 = new Circulo("Verde", 16);

//Mostrar los resultados en consola
console.log(figura1.detallesFigura());
console.log(rectangulo1.detallesRectangulo());
console.log(circulo1.detallesCirculo());