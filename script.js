const socket = io();

let labels = [];
let cpuData = [];
let ramData = [];

const cpuChart = new Chart(document.getElementById('cpuChart'), {
    type: 'line',
    data: {
        labels,
        datasets: [{ label: 'CPU (%)', data: cpuData }]
    }
});

const ramChart = new Chart(document.getElementById('ramChart'), {
    type: 'line',
    data: {
        labels,
        datasets: [{ label: 'RAM (%)', data: ramData }]
    }
});

const alertsDiv = document.getElementById('alerts');

function showAlert(message) {
    alertsDiv.innerHTML = `<div class="alert">${message}</div>`;
}

socket.on('serverData', data => {
    const time = new Date().toLocaleTimeString();

    labels.push(time);
    cpuData.push(data.cpu);
    ramData.push(data.memory);

    if (labels.length > 20) {
        labels.shift();
        cpuData.shift();
        ramData.shift();
    }

    cpuChart.update();
    ramChart.update();

    // ALERTAS
    if (data.cpu > 80) {
        showAlert(`🚨 CPU alta: ${data.cpu}%`);
    } else if (data.memory > 80) {
        showAlert(`🚨 RAM alta: ${data.memory}%`);
    } else {
        alertsDiv.innerHTML = '';
    }

    // MÉTRICAS TEXTO
    document.getElementById('uptime').innerText = `Uptime: ${Math.floor(data.uptime / 60)} min`;
    document.getElementById('cores').innerText = ` Núcleos CPU: ${data.cores}`;
    document.getElementById('totalRam').innerText = ` RAM Total: ${data.totalRam} GB`;
});

