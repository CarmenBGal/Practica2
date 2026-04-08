const tareas = ["Estudiar JS", "Hacer ejercicio"];

tareas.push("Comprar comida");

console.log("Lista actual: " + tareas);

const ultimo = tareas.slice(0, -1);

console.log("Eliminado " + ultimo);

console.log("Primer elemento " + tareas[0]);

 

const numeros = [2, 45, 66, 20, 8, 21, 7, 33, 9,10];
function sumar (lista){
    let suma = 0;
  for(elemento of lista){
    suma += elemento ;
  }
  return suma;
} 
console.log(sumar(numeros));
