const btn_generar = document.getElementById('btn-generar');
const txt_respuesta = document.getElementById('txt-respuesta');

btn_generar.addEventListener('click', function(e){
 txt_respuesta.value = tabla__multiplicar();
});


function tabla__multiplicar(){
 let n = prompt("Ingrese un numero entero");
        let resultado = "";
        for (let i = 1 ; i <= 12 ; i++){
        resultado += `${n} x ${i} = ${n * i}\n`;
        } 
        return resultado
}