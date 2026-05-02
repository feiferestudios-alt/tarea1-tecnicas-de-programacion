const btn_generar = document.getElementById('btn-generar');
const txt_respuesta = document.getElementById('txt-respuesta');

btn_generar.addEventListener('click', function(e){
 txt_respuesta.value = factorial_n();
});

function factorial_n(){
    let n = Number(prompt("¿Hasta qué número quieres el factorial?"));

    if (n <= 0) return "Ingrese un número válido";

    let resultado = 1;
    let texto = "";

    for (let i = 1; i <= n; i++){
        resultado *= i;
        texto += `${i}! = ${resultado}\n`;
    }

    return texto;
}