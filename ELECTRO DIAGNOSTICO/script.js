let lineChart, pieChart;

// NAVEGACION
function mostrar(id) {
    document.querySelectorAll('.pantalla').forEach(p => p.classList.add('oculto'));
    document.getElementById(id).classList.remove('oculto');

    if (id === "graf") cargarGraficas();
}

// DIAGNOSTICO
function calcular() {
    let checks = document.querySelectorAll('input[type="checkbox"]:checked');
    let puntaje = 0;
    let recomendaciones = [];

    checks.forEach(c => {
        puntaje += parseInt(c.value);

        if (c.parentElement.innerText.includes("extensiones"))
            recomendaciones.push("Reduce uso de extensiones");

        if (c.parentElement.innerText.includes("antigua"))
            recomendaciones.push("Renueva instalación");

        if (c.parentElement.innerText.includes("cables"))
            recomendaciones.push("Cambia cables dañados");

        if (c.parentElement.innerText.includes("protección"))
            recomendaciones.push("Instala protecciones");

        if (c.parentElement.innerText.includes("cortocircuitos"))
            recomendaciones.push("Revisión urgente");
    });

    let nivel = "";
    if (puntaje <= 3) nivel = "🟢 Bajo";
    else if (puntaje <= 7) nivel = "🟠 Medio";
    else nivel = "🔴 Alto";

    document.getElementById("nivel").innerText = nivel;
    document.getElementById("detalle").innerText = "Puntaje: " + puntaje;

    let lista = document.getElementById("recomendaciones");
    lista.innerHTML = "";
    recomendaciones.forEach(r => {
        let li = document.createElement("li");
        li.textContent = r;
        lista.appendChild(li);
    });

    let historial = JSON.parse(localStorage.getItem("historial")) || [];
    historial.push(puntaje);
    localStorage.setItem("historial", JSON.stringify(historial));
}

// GRAFICAS
function cargarGraficas() {
    let datos = JSON.parse(localStorage.getItem("historial")) || [];

    let ctx1 = document.getElementById("lineChart");
    let ctx2 = document.getElementById("pieChart");

    if (lineChart) lineChart.destroy();
    if (pieChart) pieChart.destroy();

    lineChart = new Chart(ctx1, {
        type: 'line',
        data: {
            labels: datos.map((_, i) => "Eval " + (i+1)),
            datasets: [{
                label: "Riesgo",
                data: datos,
                borderColor: "#1565c0",
                fill: false
            }]
        }
    });

    let bajos = datos.filter(d => d <= 3).length;
    let medios = datos.filter(d => d > 3 && d <= 7).length;
    let altos = datos.filter(d => d > 7).length;

    pieChart = new Chart(ctx2, {
        type: 'doughnut',
        data: {
            labels: ["Bajo", "Medio", "Alto"],
            datasets: [{
                data: [bajos, medios, altos]
            }]
        }
    });
}

// CONFIG
function guardarConfig() {
    let usuario = document.getElementById("usuario").value;
    localStorage.setItem("usuario", usuario);
    document.getElementById("usuarioText").innerText = "Hola, " + usuario;
}

// CARGA
window.onload = () => {
    let usuario = localStorage.getItem("usuario");
    if (usuario) {
        document.getElementById("usuarioText").innerText = "Hola, " + usuario;
    }
};