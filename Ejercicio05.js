// Ejercicio 5: Comprendiendo Closure con 'let' y 'var'
function Closure(){
    const funcs = [];

    // Usando 'var'
    for (var i = 0; i < 3; i++) {
        funcs.push(function() {
            console.log(i); // ¿Qué valor esperas en cada llamada? // Aqui se imprime 3,3,3 debido al alcance de 'var'
        });
    }

    funcs.forEach(func => func()); // Ejecuta las funciones almacenadas

    // Usando 'let'
    const funcsLet = [];

    for (let j = 0; j < 3; j++){
        funcsLet.push(function(){
            console.log(j) // ¿Qué valor esperas en cada llamada? // Aqui se imprime 0,1,2 debido al alcance de bloque de codigo del let
        });
    }

    funcsLet.forEach(func => func()); // Ejecuta las funciones almacenadas
}
Closure();