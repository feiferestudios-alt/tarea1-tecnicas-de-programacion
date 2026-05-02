const btn_generar = document.getElementById('btn-generar');
const txt_respuesta = document.getElementById('txt-respuesta');

btn_generar.addEventListener('click', function () {
    txt_respuesta.value = generar_primos();
});

function generar_primos() {
    let n = Number(prompt("Ingrese la cantidad de primos:"));

    let primos = '';
    let contador = 0;
    let numero = 2;

    let rango1 = 0; 
    let rango2 = 0; 

    while (contador < n) {
        if (es_primo(numero)) {
            primos += numero + ' ';
            contador++;

            if (numero >= 1 && numero <= 10) {
                rango1++;
            }

            if (numero >= 15 && numero <= 25) {
                rango2++;
            }
        }
        numero++;
    }

    return "Primos: " + primos +
           "\nEn [1,10]: " + rango1 +
           "\nEn [15,25]: " + rango2;
}

function es_primo(numero) {
    if (numero <= 1) return false;

    for (let i = 2; i <= Math.sqrt(numero); i++) {
        if (numero % i == 0) {
            return false;
        }
    }

    return true;
}