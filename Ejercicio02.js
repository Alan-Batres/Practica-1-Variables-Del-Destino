// Ejercicio 2: Inmutabilidad de 'const'
function constante(){
// 1. Declara la constante 'PI'
    const PI = 3.14;

// 2. Intente reasignar 'PI' (esto debería causar un error)
// Causa un error al intentarlo

// 3. Declara un objeto 'circle'
    const circle = {
        radius: 10
    };

// 4. Modifica la propiedad 'radius' de 'circle'
    circle['radius'] = 15;
    console.log(circle['radius']);
}
constante();