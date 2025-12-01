// OPERACIONES
// Función para validar que sea número
function esNumeroValido(valor) {
    return !isNaN(valor) && valor !== '';
}

// FUNCIONALIDAD OPERACIONES
document.getElementById("formOperaciones")?.addEventListener("submit", function(e){
    e.preventDefault();

    const n1 = document.getElementById("num1").value;
    const n2 = document.getElementById("num2").value;
    const op = document.getElementById("operacion").value;
    const resultadoEl = document.getElementById("resultadoOperacion"); // id correcto

    if (!esNumeroValido(n1) || !esNumeroValido(n2)) {
        alert('⚠️ Por favor ingresa números válidos.');
        if (resultadoEl) resultadoEl.innerText = '📊 Resultado: Entrada inválida.';
        return;
    }

    const num1 = parseFloat(n1);
    const num2 = parseFloat(n2);
    let resultado;

    switch(op) {
        case "sumar":
            resultado = num1 + num2;
            break;
        case "restar":
            resultado = num1 - num2;
            break;
        case "multiplicar":
            resultado = num1 * num2;
            break;
        case "dividir":
            if(num2 === 0){
                resultadoEl.innerText = "❌ No se puede dividir entre 0";
                return;
            }
            resultado = num1 / num2;
            break;
        default:
            resultado = "Operación no válida";
    }

    resultadoEl.innerText = `📊 Resultado: ${resultado}`;
});

// FUNCION AUXILIAR: Validar que sea número
function esNumeroValido(n) {
    return !isNaN(n) && n !== '';
}