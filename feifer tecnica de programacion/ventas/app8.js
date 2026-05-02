const btn_generar = document.getElementById('btn-generar');
const txt_respuesta = document.getElementById('txt-respuesta');

btn_generar.addEventListener('click', function () {
    txt_respuesta.value = calcular_sueldo();
});


function calcular_sueldo() {
    let nombre = prompt("Ingrese el nombre del vendedor:");
    let sueldo = Number(prompt("Ingrese el sueldo básico:"));
    let n = Number(prompt("Ingrese la cantidad de ventas:"));

    let totalVentas = 0;

    for (let i = 1; i <= n; i++) {
        let venta = Number(prompt("Ingrese la venta " + i + ":"));
        totalVentas += venta;
    }

    let comision = totalVentas * 0.10;
    let sueldoTotal = sueldo + comision;

    return "Vendedor: " + nombre +
           "\nTotal ventas: " + totalVentas +
           "\nComisión: " + comision +
           "\nSueldo total: " + sueldoTotal;
}