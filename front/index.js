const express = require("express");
const app = express();
const server = require('http').createServer(app)
const io = require("socket.io")(server, {
    cors: {
        origin: "http://localhost:3001",
        methods: ["GET", "POST"]
    }
});

let rooms = []
let users = []
app.get("/", (req, res) => {
    res.sendFile(`${__dirname}/public/index.html`)
})
io.on('connection', (socket) => {

    io.emit('all_room', (rooms))

    users[socket.id] = { username: null }
    console.log('io instance : ' + users)

    socket.on('setUsername', (username) => {
        if (users[socket.id]) {
            users[socket.id].username = username;
            console.log(username + ' stock in users ')
            console.log(users)
        }
        io.emit('all_room', (rooms))

        io.emit("update", { username: username, event: 'connected' })
    });
    socket.on('joinRoom', (room) => {
        socket.join(room);
        console.log(`User : ${socket.id} joined room: ${room}`);

        io.emit("update", { username: users[socket.id].username, event: 'join room ' + room })

    });

    socket.on('leaveRoom', (room) => {
        socket.leave(room);
        console.log(`User left room: ${room}`);
        io.emit('all_room', (rooms))
        console.log(users)

        io.emit("update", { username: users[socket.id].username, event: "left the room " + room })


    });

    socket.on('new_room', (room) => {
        rooms.push({ name: room, chat: [] })
        io.emit('all_room', (rooms))
        console.log(rooms)

        io.emit("update" , { username: users[socket.id].username , event : 'create a new room name ' + room})


    })


    socket.on("message", (socketId, room, msg) => {
        let username = users[socketId].username
        rooms[room].chat.push({ 'login': username, 'msg': msg })

        io.to(room).emit("message", username, msg)

        console.log("envoie de " + JSON.stringify(username))
        console.log('msg ddebuug : ' + msg)
        console.log(rooms[room])
        console.log(users)

    })

    console.log('tout les users :' + users)
})


server.listen("3000", () => {
    console.log("app listening on port 3000");
})
