const btn_generar = document.getElementById('btn-generar');
const txt_respuesta = document.getElementById('txt-respuesta');

btn_generar.addEventListener('click', function(e){
 txt_respuesta.value = potencias();
});


function potencias(){
let base = Number(prompt('Ingrese la base '));
let exponente = Number(prompt('Ingrese el exponente'))
let resultado =1;
let texto ='';
for(let i = 1; i <= exponente ; i++){
resultado *= base;
texto += `${base}^${i} = ${resultado}\n`;
}
return texto
}