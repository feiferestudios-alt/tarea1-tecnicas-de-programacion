const btn_generar = document.getElementById('btn-generar');
const txt_respuesta = document.getElementById('txt-respuesta');

btn_generar.addEventListener('click', function(e){
 txt_respuesta.value = serie_fibonacci();
});

function serie_fibonacci(){
    let serie ='';
    let num1 = 1;
    let num2 = 1;
    let resultado = ''; 

    for(let i = 1 ; i <= 5; i++){
        resultado = num1+num2;
        serie += resultado + ' ';

        num1 = num2
        num2 = resultado;
    }
    return serie
}