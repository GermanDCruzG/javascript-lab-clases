//Ejercício de código Javascript de Generation
//Creado por: Germán D Cruz G.
//Laboratorio Declarando Clases

// Ejercicio 2: Sistema de empleados
// Crea un sistema de clases para representar empleados de una empresa:
//1. Clase Empleado con propiedades: nombre, edad, salarioBase y método calcularSalario() 
// que devuelve el salario base.
//2. Clase Gerente que herede de Empleado y añada bonificacion. Sobrescribe calcularSalario() 
// para que sume la bonificación.
//3. Clase Desarrollador que herede de Empleado y añada lenguaje. El salario es igual al base.
//Crea instancias de cada tipo y muestra sus salarios.

//Clase base Empleado
//Define las propiedades comunes
class Empleado {
  constructor(nombre, edad, salarioBase) {
    this.nombre = nombre;
    this.edad = edad;
    this.salarioBase = salarioBase;
  }
    //El método calcularSalario devuelve la información del salario
  calcularSalario() {
    return this.salarioBase;
  }
  obtenerDetalles() {
    return `Empleado: ${this.nombre}, Edad: ${this.edad}, Salario: $${this.calcularSalario()}`;
  }
}

//Clase hija Gerente hereda de Empleado y agrega nuevas propiedades
class Gerente extends Empleado {
  constructor(nombre, edad, salarioBase, bonificacion) {
    super(nombre, edad, salarioBase); 
    this.bonificacion = bonificacion;
  }
  calcularSalario() {
    return this.salarioBase + this.bonificacion;
  }
  obtenerDetalles() {
    return `Gerente: ${this.nombre}, Edad: ${this.edad}, Salario total: $${this.calcularSalario()} (Incluye bonificación de $${this.bonificacion})`;
  }
}

//Clase hija Desarrollador hereda de Empleado y agrega nuevas propiedades
class Desarrollador extends Empleado {
  constructor(nombre, edad, salarioBase, lenguaje) {
    super(nombre, edad, salarioBase);
    this.lenguaje = lenguaje;
  }
  obtenerDetalles() {
    return `Desarrollador: ${this.nombre}, Edad: ${this.edad}, Lenguaje: ${this.lenguaje}, Salario: $${this.calcularSalario()}`;
  }
}

//Crear instancias de cada clase
const empleado1 = new Empleado("Oscar Gómez", 28, 2500000);
const gerente1 = new Gerente("Carlos Ruiz", 40, 4000000, 1500000);
const desarrollador1 = new Desarrollador("Germán Cruz", 42, 3500000, "JavaScript");

//Mostrar los resultados en consola
console.log(empleado1.obtenerDetalles());
console.log(gerente1.obtenerDetalles());
console.log(desarrollador1.obtenerDetalles());