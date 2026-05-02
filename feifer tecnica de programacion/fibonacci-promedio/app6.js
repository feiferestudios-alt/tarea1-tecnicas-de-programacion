const btn_generar = document.getElementById('btn-generar');
const txt_respuesta = document.getElementById('txt-respuesta');

btn_generar.addEventListener('click', function(e){
 txt_respuesta.value = fibonacci_completo();
});



function fibonacci_completo() {
    let n = Number(prompt("Ingrese la cantidad de números:"));

    let num1 = 0;
    let num2 = 1;
    let serie = '';
    let contadorPrimos = 0;
    let suma = 0;

    for (let i = 1; i <= n; i++) {
        serie += num1 + ' ';
        suma += num1;

        if (es_primo(num1)) {
            contadorPrimos++;
        }

        let resultado = num1 + num2;
        num1 = num2;
        num2 = resultado;
    }

    let promedio = suma / n;

    return "Serie: " + serie +
           "\nPrimos: " + contadorPrimos +
           "\nSuma: " + suma +
           "\nPromedio: " + promedio;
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