var nombre = "Ana";
console.log("1.1 Nombre original:", nombre);
nombre = "Carlos";
console.log("1.1 Nombre reasignado:", nombre);

// Ejercicio 1.2 — const NO permite reasignación
/*
  const pais = "Colombia";
  pais = "México"; // TypeError: Assignment to constant variable.
  
  Explicación: `const` declara una constante. Una vez asignado el valor,
  no se puede reasignar. Lanza un TypeError en tiempo de ejecución.
*/
console.log("1.2 const no permite reasignación — ver comentario en el código.");

// Ejercicio 1.3 — let tiene alcance de bloque
if (false) {
  let edad = 25; // Esta variable solo existe dentro de este bloque
}
// console.log(edad); // ❌ ReferenceError: edad is not defined
/*
  Explicacion: `let` tiene scope de bloque {}. Como el if nunca se ejecutó,
  el bloque nunca corrió y la variable nunca fue declarada.
  Incluso si el if se ejecutara, `edad` no sería accesible fuera del bloque.
*/
console.log("1.3 let tiene scope de bloque — ver comentario en el código.");
 

//  2. TIPOS DE DATOS (Primitivos y Complejos)
// ============================================================
 
// Ejercicio 2.1 — Tipos primitivos
let texto     = "Hola mundo";          // string
let numero    = 42;                    // number
let activo    = true;                  // boolean
let vacio     = null;                  // null
let indefinido;                        // undefined
 
console.log("2.1 string:",    typeof texto);      // "string"
console.log("2.1 number:",    typeof numero);     // "number"
console.log("2.1 boolean:",   typeof activo);     // "boolean"
console.log("2.1 null:",      typeof vacio);      // "object" ← quirk histórico de JS
console.log("2.1 undefined:", typeof indefinido); // "undefined"
 
// Ejercicio 2.2 — Tipos complejos
let persona = { nombre: "Laura", edad: 30 };
let hobbies = ["leer", "correr", "programar"];
 
console.log("2.2 typeof persona:", typeof persona); // "object"
console.log("2.2 typeof hobbies:", typeof hobbies); // "object" (los arrays son objetos en JS)
console.log("2.2 ¿Es array?:",     Array.isArray(hobbies)); // true
 
//  3. CONVERSIÓN DE TIPOS (Implícita y Explícita)
// ============================================================
 
// Ejercicio 3.1 — Conversión implícita
let numero1 = 10;
let numero2 = "5";
 
console.log("3.1 numero1 + numero2:", numero1 + numero2);
// Resultado: "105" (string) — JS convierte el número a string y los concatena.
 
console.log("3.1 numero1 * numero2:", numero1 * numero2);
// Resultado: 50 (number) — JS convierte el string a número para multiplicar.
 
// Ejercicio 3.2 — Conversión explícita
let numAString   = String(25);
let stringANum   = Number("100");
let boolVacio    = Boolean("");
let boolConTexto = Boolean("hola");
 
console.log("3.2 String(25):",     numAString,   typeof numAString);   // "25" string
console.log("3.2 Number('100'):",  stringANum,   typeof stringANum);   // 100 number
console.log('3.2 Boolean(""):',    boolVacio);    // false — string vacío es falsy
console.log('3.2 Boolean("hola"):', boolConTexto); // true  — string con contenido es truthy
 

//  4. OPERADORES, CONDICIONALES, CICLOS Y EXCEPCIONES
// ============================================================
 
// Ejercicio 4.1 — Igualdad estricta vs abstracta
console.log("4.1 10 === '10':", 10 === "10"); // false — distinto tipo (number vs string)
console.log("4.1 10 ==  '10':", 10 ==  "10"); // true  — == convierte tipos antes de comparar
/*
  DIFERENCIA:
  == (igualdad abstracta): hace coerción de tipos antes de comparar.
  === (igualdad estricta): compara valor Y tipo sin conversión. Preferir siempre ===.
*/
 
// Ejercicio 4.2 — Par o impar
let numeroParImpar = 7;
if (numeroParImpar % 2 === 0) {
  console.log("4.2", numeroParImpar, "es PAR");
} else {
  console.log("4.2", numeroParImpar, "es IMPAR");
}
 
// Ejercicio 4.3 — Ciclo for del 1 al 5
process.stdout.write("4.3 Números del 1 al 5: ");
for (let i = 1; i <= 5; i++) {
  process.stdout.write(i + (i < 5 ? ", " : "\n"));
}
 
// Ejercicio 4.4 — try...catch
try {
  throw new Error("Este es un error.");
} catch (error) {
  console.log("4.4 ¡Ocurrió un error! Mensaje:", error.message);
}

//  5. FUNCIONES Y ARROW FUNCTIONS
// ============================================================
 
// Ejercicio 5.1 — Función tradicional
function multiplicar(a, b) {
  return a * b;
}
console.log("5.1 multiplicar(4, 5):", multiplicar(4, 5)); // 20
 
// Ejercicio 5.2 — Arrow function de una línea
const multiplicarArrow = (a, b) => a * b;
console.log("5.2 multiplicarArrow(4, 5):", multiplicarArrow(4, 5)); // 20
 
// Ejercicio 5.3 — Arrow function sin parámetros
const saludar = () => "¡Hola a todos!";
console.log("5.3 saludar():", saludar());
 

//  6. SCOPE Y CONTEXTOS
// ============================================================
 
// Ejercicio 6.1 — Scope global vs local
let variableGlobal = "Soy global";
 
function probarScope() {
  let variableLocal = "Soy local";
  console.log("6.1 Dentro de la función — global:", variableGlobal); // ✅ accesible
  console.log("6.1 Dentro de la función — local:",  variableLocal);  // ✅ accesible
}
probarScope();
console.log("6.1 Fuera de la función — global:", variableGlobal);    // ✅ accesible
// console.log(variableLocal); // ❌ ReferenceError: variableLocal is not defined
console.log("6.1 variableLocal no es accesible fuera de la función.");
 
// Ejercicio 6.2 — this en un objeto
const coche = {
  marca: "Toyota",
  mostrarMarca() {
    console.log("6.2 La marca del coche es:", this.marca);
    // `this` hace referencia al objeto `coche` que contiene el método.
  }
};
coche.mostrarMarca();
/*
  EXPLICACIÓN: Dentro de un método de objeto, `this` apunta al objeto
  que invocó el método — en este caso, `coche`.
*/
 

//  7. ARRAYS
// ============================================================
 
// Ejercicio 7.1 — Métodos mutables
let frutas = ["Manzana", "Banana"];
console.log("7.1 Array inicial:", frutas);
 
frutas.push("Naranja");
console.log("7.1 Después de push('Naranja'):", frutas);
 
frutas.pop();
console.log("7.1 Después de pop():", frutas);
 
// Ejercicio 7.2 — Métodos inmutables (crean nuevo array)
let numeros = [1, 2, 3];
 
let dobles  = numeros.map(n => n * 2);
console.log("7.2 map() — cada número × 2:", dobles);      // [2, 4, 6]
 
let mayores = numeros.filter(n => n > 1);
console.log("7.2 filter() — mayores a 1:", mayores);       // [2, 3]
 
// Ejercicio 7.3 — Iteración
console.log("7.3 forEach() sobre frutas:");
frutas.forEach(fruta => console.log("  -", fruta));
 
let frutaEncontrada = frutas.find(f => f === "Banana");
console.log("7.3 find('Banana'):", frutaEncontrada);        // "Banana"
 
let indiceManzana = frutas.findIndex(f => f === "Manzana");
console.log("7.3 findIndex('Manzana'):", indiceManzana);    // 0
 
 //  8. OBJETOS Y CLASES
// ============================================================
 
// Ejercicio 8.1 — Métodos en objetos
const libro = {
  titulo: "Cien años de soledad",
  autor: "Gabriel García Márquez",
  mostrarInfo() {
    console.log(`8.1 "${this.titulo}" — escrito por ${this.autor}`);
  }
};
libro.mostrarInfo();
 
// Ejercicio 8.2 — Clase básica
class Animal {
  constructor(nombre) {
    this.nombre = nombre;
  }
  saludar() {
    return `Hola, soy ${this.nombre}.`;
  }
}
 
const gato = new Animal("Mishi");
console.log("8.2", gato.saludar()); // "Hola, soy Mishi."
 
// Ejercicio 8.3 — Herencia con extends y super
class Perro extends Animal {
  constructor(nombre, raza) {
    super(nombre); // Llama al constructor de Animal
    this.raza = raza;
  }
  saludar() {
    return `${super.saludar()} Soy un ${this.raza}.`;
  }
}
 
const miPerro = new Perro("Rex", "Labrador");
console.log("8.3", miPerro.saludar()); // "Hola, soy Rex. Soy un Labrador."
 