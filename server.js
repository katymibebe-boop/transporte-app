
const express = require('express');
const http = require('http');
const socketio = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = socketio(server, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());

let drivers = [];

io.on('connection', socket => {
  socket.on('driver:online', data => {
    drivers.push({ ...data, socketId: socket.id });
  });

  socket.on('ride:request', ride => {
    let nearest = drivers[0];
    if (nearest) io.to(nearest.socketId).emit('ride:offer', ride);
  });
});

server.listen(3000, () => console.log('Backend activo en puerto 3000'));
