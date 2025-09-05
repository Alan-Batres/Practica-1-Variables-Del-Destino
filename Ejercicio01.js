// Ejercicio 1: Diferencias entre 'var' y 'let'
function displayMessage(){
    var message = "Hello, World!";
    if (true) {
        let message = 'Hello, Javascript!';
        console.log(message);
    }
    console.log(message);
}
// Llama a la función
displayMessage();