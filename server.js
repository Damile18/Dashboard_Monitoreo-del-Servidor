const express = require('express');
const http = require('http');
const socketIO = require('socket.io');
const os = require('os');

const app = express();
const server = http.createServer(app);
const io = socketIO(server);

app.use(express.static('public'));

function getCPUUsage() {
    const cpus = os.cpus();
    let idle = 0, total = 0;

    cpus.forEach(cpu => {
        for (let type in cpu.times) {
            total += cpu.times[type];
        }
        idle += cpu.times.idle;
    });

    return ((1 - idle / total) * 100).toFixed(2);
}

setInterval(() => {
    io.emit('serverData', {
        cpu: getCPUUsage(),
        memory: ((os.totalmem() - os.freemem()) / os.totalmem() * 100).toFixed(2),
        uptime: os.uptime(),
        cores: os.cpus().length,
        totalRam: (os.totalmem() / 1024 / 1024 / 1024).toFixed(1)
    });
}, 1000);

server.listen(4000, () => {
  console.log('Servidor en http://localhost:4000');
});
