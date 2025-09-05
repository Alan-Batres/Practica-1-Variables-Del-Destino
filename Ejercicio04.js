// Ejercicio 4: Ciclos y Alcance de Variables
function forloop(){
    // 1. Usando 'var'
    for (var i = 0; i <= 4; i++) {
        //Imprime en consola el valor de i
        console.log(i);
    }
    //Imprime en consola el valor de i
    console.log(i);
    
    // 2. Usando 'let'
    for (let j = 0; j <= 4; j++){
        //Imprime en consola el valor de i
        console.log(j);
    }
    // Imprime en consola el valor de i
    // Da error por el alcance de bloque del 'let'

    // 3. Usando 'const'
    // Da error al utilizar una constante debido a que se le tiene que reasignar su valor debido a que es un contador
}
forloop();