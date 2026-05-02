const btn_generar = document.getElementById('btn-generar');
const txt_respuesta = document.getElementById('txt-respuesta');

btn_generar.addEventListener('click', function () {
    txt_respuesta.value = calcular();
});

function calcular() {
    let A = Number(prompt("Ingrese el número A:"));
    let B = Number(prompt("Ingrese el número B:"));

    let producto = 0;
    for (let i = 1; i <= B; i++) {
        producto += A;
    }

    let potencia = 1;
    for (let i = 1; i <= B; i++) {
        potencia *= A;
    }

    return "Producto (A * B): " + producto +
           "\nPotencia (A^B): " + potencia;
}