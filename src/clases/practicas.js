////////////////////////////////////////////////////////
////////////////////////////////////////////////////////
//Ejemplos con map

/* const numeros = [5, -4, -2, 4, 5, 0, 7];
const dobles = numeros.map(function (numero, posicion) {
  return numero*2;
});
console.log({dobles}); */

/* const productos = [
  { id: 'ssjdi3jij32454g', nombre: 'jhonatan', precio: 500},
  { id: 'ssjdi2334223ds3', nombre: 'Pedro', precio: 2000},
  { id: 'ssjdi3jxcvvdf44', nombre: 'Calvo', precio: 1500}
];

const productosConDescuento = productos.map( function(producto) {
  if(producto.precio < 1000) return producto;
  return { ...producto, precio: producto.precio * 0.9 };
});

console.log(productosConDescuento); */

/* const productos = [
  { id: 'ssjdi3jij32454g', nombre: 'jhonatan', precio: 500},
  { id: 'ssjdi2334223ds3', nombre: 'Pedro', precio: 2000},
  { id: 'ssjdi3jxcvvdf44', nombre: 'Calvo', precio: 1500}
];

const idProductos1 = productos.map( function(producto, indice) {
  return producto.id;
});

const idProductos2 = productos.map((producto, indice) => {
  return producto.id;
});

const idProductos3 = productos.map(producto => {
  return producto.id;
});

const idProductos4 = productos.map(producto => producto.id);

const idProductos5 = productos.map(({id}) => id);

console.log(idProductos1);
console.log(idProductos2);
console.log(idProductos3);
console.log(idProductos4);
console.log(idProductos5); */

////////////////////////////////////////////////////////
////////////////////////////////////////////////////////
//Ejemplos con Filter

/* const productos = [
  { id: "ssjdi3jij32454g", nombre: "jhonatan", precio: 500 },
  { id: "ssjdi2334223ds3", nombre: "Pedro", precio: 2000 },
  { id: "ssjdi3jxcvvdf44", nombre: "Calvo", precio: 1500 },
];

const isbarato = producto => producto.precio < 1000;
const iscaro = producto => !isbarato(producto);

const productosBaratos = productos.filter(isbarato);
const productosCaros = productos.filter(iscaro);

console.log(productosBaratos);
console.log(productosCaros); */

//obtener los numeros que no se repiten
/* const numeros = [5, 3, 7, 5, 3, 1];
const numerosUnicos = numeros.filter((numero, posicion, arreglo) => {
  return posicion === arreglo.indexOf(numero);
});

console.log(numerosUnicos); */

////////////////////////////////////////////////////////
////////////////////////////////////////////////////////
//reduce
//acumular los numeros que hay dentro del arreglo
/* const numeros = [5, 3, 7, 5, 3, 1];

let total1 = numeros
  .filter((numero, posicion, arreglo) => {
    return posicion === arreglo.indexOf(numero);
  })
  .reduce((acumulador, numero) => acumulador + numero, 0);

let total2 = numeros.reduce((acumulador, numero) => acumulador + numero, 0);

const acumular = (acumulador, numero) => acumulador + numero;
let total3 = numeros.reduce(acumular, 0);

console.log(total1);
console.log(total2);
console.log(total3); */

////////////////////////////////////////////////////////
////////////////////////////////////////////////////////
//Combinacion de map, filter, reduce
/* const productos = [
  { id: "ssjdi3jij32454g", nombre: "sdf3", precio: 500 },
  { id: "ssjdi3jij32454g", nombre: "er", precio: 700 },
  { id: "ssjdi3jij32454g", nombre: "dsf", precio: 100 },
  { id: "ssjdi3jij32454g", nombre: "sdfs", precio: 450 },
  { id: "ssjdi2334223ds3", nombre: "Pedro", precio: 2000 },
  { id: "ssjdi3jxcvvdf44", nombre: "Calvo", precio: 1500 },
];
const isbarato = (producto) => producto.precio < 1000;
const obtenerprecio = (producto) => producto.precio;
const acumular = (acumulador, numero) => acumulador + numero;

//const baratos = productos.filter(isbarato);
const arregloNumeros = productos.filter(isbarato).map(obtenerprecio);

const precioProductosBaratos = arregloNumeros.reduce(acumular, 0);

console.log(precioProductosBaratos/arregloNumeros.length); */

////////////////////////////////////////////////////////
////////////////////////////////////////////////////////
//Ejercicios simples
//Obtener el cuadrado de un numero
/* const numeros = [ 1, 2, 3, 4, 5 ];

const resultado = numeros.map(numero => numero*numero);
console.log(resultado); */

//Sumar todos los positivos, si el arreglo esta vacio entonces retornar 0
//const numeros = [];
/* const numeros = [1, -4, 12, 0, -3, 29, -150];
const resultado = numeros
  .filter((numero) => numero > 0)
  .reduce((acumulador, numero) => acumulador + numero, 0);

console.log(resultado); */

//Calcular la media y la mediana
/* const input = [12, 46, 32, 64];
input.sort((a, b) => a - b);

console.log(input.reduce(
  (accumulator, currentValue, index, array) => {
    accumulator.mean += currentValue / array.length;

    if (Math.abs(index + 1 - array.length / 2) < 1) {
      accumulator.median = currentValue;
    }

    return accumulator;
  },
  { mean: 0, median: 0 }
)); */

//Averiguar las iniciales de los nombres
//const input = "George Raymond Richard Martin";
/* const input = "Jhonatan stiwar gaitan pabon";
const arregloNombres = input.split(" ");
const resultado = arregloNombres.map(function (elemento, indice, arreglo) {
  return elemento.substring(0, 1);
}).join('');
console.log(resultado); */

//obtener la edad de las personas encontrar encontrar el menor el mayor
//y la diferencia
/* const input = [
  {
    name: "John",
    age: 13,
  },
  {
    name: "Mark",
    age: 56,
  },
  {
    name: "Rachel",
    age: 45,
  },
  {
    name: "Nate",
    age: 67,
  },
  {
    name: "Jeniffer",
    age: 65,
  },
];
const edad = input.map((elemento) => elemento.age);
console.log(Math.min(...edad));
console.log(Math.max(...edad));
console.log(Math.max(...edad) - Math.min(...edad)); */

//encontrar que significa cada palabra teniendo en cuenta la primera y ultima palbra
//Jhonatan = j7n
//const createNumeronym = (palabra) => palabra[0] + (palabra.length - 2) + palabra[palabra.length - 1];
/* const input = "Every developer likes to mix kubernetes and javascript";
const createNumeronym = (word) =>
  word[0] + (word.length - 2) + word[word.length - 1];

const palabras = input.split(" ").map(function (palabra, indice) {
  if (palabra.length > 4) {
    return palabra[0] + (palabra.length - 2) + palabra[palabra.length - 1];
  }
  return palabra;
}).join(" ");
console.log(palabras); */

/* const input = "Every developer likes to mix kubernetes and javascript";
const arre = (palabra) => palabra[0] + (palabra.length - 2) + palabra[palabra.length - 1]
console.log(
  input
    .split(" ")
    .map((palabra) =>
      palabra.length >= 4
        ? arre(palabra)
        : palabra
    )
    .join(" ")
); */

//encontrar el factorial de un numero N
/* const input = 6;
const array = new Array(input).fill(null);
const res = array.map(function(_, index){
  return index+1;
}).reduce((acumulador, valor) => acumulador*valor);
console.log(res); */

//aplanar y buscar la letra y cuantas veces se repite
/* const input = [
  ['a', 'b', 'c'],
  ['c', 'd', 'f'],
  ['d', 'f', 'g'],
];
const aplanar = input.flat(2)
const res = aplanar.reduce((acumulador, valor) => {
  if(acumulador[valor]) {
    acumulador[valor]++;
  } else {
    acumulador[valor] = 1;
  }
  return acumulador;
}, {});
console.log(aplanar);
console.log(res); */

////////////////////////////////////////////////////////
////////////////////////////////////////////////////////
//obtener todos los numeros mayores a 0 y menores a 500 que sean del propietario jhonatan
/* const productos = [
  { id: "srtrtrfij32454g", propietario: "stiwar", precio: 400 },
  { id: "srtrtrfij32454g", propietario: "stiwar", precio: 300 },
  { id: "ssjrtjij32454g", propietario: "stiwar", precio: 100 },
  { id: "srtrtrfij32454g", propietario: "stiwar", precio: 100 },
  { id: "ssjdi3jij32454g", propietario: "stiwar", precio: 100 },
  { id: "ssjdi3jij32454g", propietario: "stiwar", precio: 500 },
  { id: "ssjdi3jij32454g", propietario: "stiwar", precio: 700 },
  { id: "ssjdi3jij32454g", propietario: "stiwar", precio: 500 },
  { id: "ssjdi3jij32454g", propietario: "stiwar", precio: 700 },
  { id: "ssjdi3jij32454g", propietario: "Pedro", precio: 450 },
  { id: "ssjdi2334223ds3", propietario: "Pedro", precio: 2000 },
  { id: "ssjdi3jxcvvdf44", propietario: "Pedro", precio: 1500 },
];

const filterValidator = (elemento) =>
  elemento.precio > 0 &&
  elemento.precio < 500 &&
  elemento.propietario === "stiwar" &&
  elemento.id === "srtrtrfij32454g";
const mapValidador = (elemento) => elemento.precio;
const reduceValidator = (acumulador, elemento) => elemento + acumulador;

const precios = productos.filter(filterValidator).map(mapValidador);
const resultado = precios.reduce(reduceValidator);
console.log(resultado / precios.length); */

//quitar todos los elementos repetidos, quitar los negativos y los ceros
//Ordenar un arreglo de menor a mayor traer el valor minimo, el valor maximo
//el promedio
/* const numeros = [
  -4,
  -10,
  -5,
  -45,
  -15,
  -45,
  -88,
  10,
  50,
  40,
  80,
  33,
  15,
  77,
  65,
  7,
  10,
  23,
  40,
  50,
  15,
  0,
  0,
  77,
];

const filtroParametro = (elemento, index, arreglo) =>
  elemento > 0 && index === arreglo.indexOf(elemento);
const reduceParametro = (acumulador, elemento) => acumulador + elemento;

const res = numeros.filter(filtroParametro).sort((a, b) => a - b);
const suma = res.reduce(reduceParametro);
console.log("Min:", Math.min(...res));
console.log("Max:", Math.max(...res));
console.log("Max-Min:", Math.max(...res) - Math.min(...res));
console.log("Promedio:", suma / res.length);
console.table(res); */

export const students = [
  {
    name: "Jill",
    lastname: "Doe",
    age: 23,
    course: "Marketing",
  },
  {
    name: "John",
    lastname: "Doe",
    age: 20,
    course: "Web Development",
  },
  {
    name: "Jack",
    lastname: "Doe",
    age: 22,
    course: "Accounting",
  },
  {
    name: "Ryan",
    lastname: "Ray",
    age: 20,
    course: "Web Development",
  },
  {
    name: "Jane",
    lastname: "Doe",
    age: 21,
    course: "Financial Management",
  },
];

const developers = [
  {
    id: 1,
    name: "John",
    skills: ["HTML", "CSS", "JavaScript", "React", "Redux", "NodeJS"],
  },
  {
    id: 2,
    name: "Jane",
    skills: ["HTML", "CSS", "JavaScript", "React", "Redux", "NodeJS"],
  },
  {
    id: 3,
    name: "Jack",
    skills: ["HTML", "CSS", "JavaScript", "React", "Redux", "NodeJS"],
  },
];

export const points = [
  100, 20, 30, 44, 55, 70, 90, 10, 30, 45, 60, 80, 100, 100,
];
