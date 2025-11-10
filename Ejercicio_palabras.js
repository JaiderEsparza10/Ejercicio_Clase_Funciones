import { palabra_palindroma } from "./Modulo/comprobar_palabra.js";

let palabra;
palabra = prompt(`Ingrese la palabra que desea verificar: `)
let palabra_corregida = palabra.toLowerCase().trim();
let palabra_reversa = palabra_palindroma(palabra_corregida)

if (palabra_corregida == palabra_reversa){
    alert(`La palabra es palindroma`)
}
else {
    alert(`La palabra no es palindroma`)
}