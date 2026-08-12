// ================================
// VARIABLES
// ================================

const formulario = document.getElementById("formularioKpi");
const tablaKpis = document.getElementById("tablaKpis");

const totalKpis = document.getElementById("totalKpis");
const kpisCumplidos = document.getElementById("kpisCumplidos");
const kpisPendientes = document.getElementById("kpisPendientes");


// Aquí vamos a guardar todos los KPIs
let kpis = [];


// ================================
// AGREGAR KPI
// ================================

formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const meta = Number(document.getElementById("meta").value);
    const valor = Number(document.getElementById("valor").value);

    const kpi = {
        nombre: nombre,
        meta: meta,
        valor: valor
    };

    kpis.push(kpi);

    mostrarKpis();

    formulario.reset();

});


// ================================
// MOSTRAR KPIs
// ================================

function mostrarKpis() {

    tablaKpis.innerHTML = "";

    kpis.forEach(function(kpi, indice) {

        const porcentaje = (kpi.valor / kpi.meta) * 100;

        let estado;

        if (porcentaje >= 100) {
            estado = "Cumplido";
        } else {
            estado = "Pendiente";
        }

        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${kpi.nombre}</td>
            <td>${kpi.meta}</td>
            <td>${kpi.valor}</td>
            <td>${porcentaje.toFixed(1)}%</td>
            <td>${estado}</td>
            <td>
                <button onclick="eliminarKpi(${indice})">
                    Eliminar
                </button>
            </td>
        `;

        tablaKpis.appendChild(fila);

    });

    actualizarDashboard();
}


// ================================
// ELIMINAR KPI
// ================================

function eliminarKpi(indice) {

    kpis.splice(indice, 1);

    mostrarKpis();

}


// ================================
// ACTUALIZAR DASHBOARD
// ================================

function actualizarDashboard() {

    totalKpis.textContent = kpis.length;

    const cumplidos = kpis.filter(function(kpi) {

        return (kpi.valor / kpi.meta) * 100 >= 100;

    });

    kpisCumplidos.textContent = cumplidos.length;

    kpisPendientes.textContent =
        kpis.length - cumplidos.length;
}
