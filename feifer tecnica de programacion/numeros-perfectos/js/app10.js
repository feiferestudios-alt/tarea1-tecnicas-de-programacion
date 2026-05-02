const btn_generar = document.getElementById('btn-generar');
const txt_respuesta = document.getElementById('txt-respuesta');

btn_generar.addEventListener('click', function(e){
 txt_respuesta.value = generar_numeros_perfectos_vector();
});

function generar_numeros_perfectos(){
    let primo =2;
    let primer_numero_perfecto = calcular_perfecto(primo);
    let cadena = primer_numero_perfecto + ', '
    
    for(primo = 3; primo <=7 ; primo += 2){
       let numero_perfecto = calcular_perfecto(primo);
       cadena = cadena + numero_perfecto + ', '
    }
    return cadena;

}
function generar_numeros_perfectos_vector(){
    let vector= [];
    let primo =2;
    let primer_numero_perfecto = calcular_perfecto(primo);
    vector.push(primer_numero_perfecto);
    for(primo = 3; primo <=7 ; primo += 2){
       let numero_perfecto = calcular_perfecto(primo);
       vector.push(numero_perfecto)
    }
    return vector.join(', ');

}
function calcular_perfecto(primo){
    let respuesta = (2**(primo -1))*((2**primo)-1)
    return respuesta
}