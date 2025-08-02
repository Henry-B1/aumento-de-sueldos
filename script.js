function calcularSueldos() {
    let sueldo;
    let totalAntiguos = 0;
    let totalNuevos = 0;

    while (true) {
        sueldo = parseFloat(prompt("Ingrese el sueldo del empleado (o -1 para terminar):"));

        if (sueldo === -1) break;

        if (isNaN(sueldo) || sueldo <= 0) {
            alert("Por favor, ingrese un sueldo válido mayor que cero.");
            continue;
        }

        let aumento = (sueldo < 1000) ? sueldo * 0.15 : sueldo * 0.12;
        let nuevoSueldo = sueldo + aumento;

        alert(
            `Sueldo actual: Q${sueldo.toFixed(2)}\n` +
            `Aumento: Q${aumento.toFixed(2)}\n` +
            `Nuevo sueldo: Q${nuevoSueldo.toFixed(2)}`
        );

        totalAntiguos += sueldo;
        totalNuevos += nuevoSueldo;
    }

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `
        <h4>Resultados finales</h4>
        <p><strong>Total sueldos antiguos:</strong> Q${totalAntiguos.toFixed(2)}</p>
        <p><strong>Total sueldos nuevos:</strong> Q${totalNuevos.toFixed(2)}</p>
    `;
}
