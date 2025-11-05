//Ejercício de código Javascript de Generation
//Creado por: Germán D Cruz G.
//Laboratorio Declarando Clases

// Ejercicio 3: Sistema de productos electrónicos
// Modela un sistema de productos electrónicos con:
// 1. Clase Producto con nombre, precio, marca y método descripcion().
// 2. Clase Telefono que herede de Producto y añada almacenamiento, ram.
// 3. Clase Laptop que herede de Producto y añada procesador, pulgadas.
// Crea instancias y muestra sus descripciones.

//Clase base Producto
//Define las propiedades comunes
class Producto {
  constructor(nombre, precio, marca) {
    this.nombre = nombre;
    this.precio = precio;
    this.marca = marca;
  }
    //El método descripcion devuelve la información del producto
  descripcion() {
    return `Producto: ${this.nombre}, Precio: ${this.precio}, Marca: ${this.marca}`;
  }
}

//Clase hija Telefono hereda de Producto y agrega nuevas propiedades
class Telefono extends Producto {
  constructor(nombre, precio, marca, almacenamiento, ram) {
    super(nombre, precio, marca); 
    this.almacenamiento = almacenamiento;
    this.ram = ram;
  }
  detallesTelefono() {
    return `Teléfono: ${this.nombre}, Precio: ${this.precio}, Marca: ${this.marca}, Almacenamiento: ${this.almacenamiento}, RAM: ${this.ram})`;
  }
}

//Clase hija Laptop hereda de Producto y agrega nuevas propiedades
class Laptop extends Producto {
  constructor(nombre, precio, marca, procesador, pulgadas) {
    super(nombre, precio, marca);
    this.procesador = procesador;
    this.pulgadas = pulgadas;
  }
  detallesLaptop() {
    return `Laptop: ${this.nombre}, Precio: ${this.precio}, Marca: ${this.marca}, Procesador: ${this.procesador}, Pulgadas: ${this.pulgadas}`;
  }
}

//Crear instancias de cada clase
const producto1 = new Producto("LOQ", 4500000, "Lenovo");
const telefono1 = new Telefono("Redmi", 2850000, "Xiaomi", 256, 8);
const laptop1 = new Laptop("Vivo Book 16", 3999900, "Asus", "AMD Ryzen 7", 16);

//Mostrar los resultados en consola
console.log(producto1.descripcion());
console.log(telefono1.detallesTelefono());
console.log(laptop1.detallesLaptop());