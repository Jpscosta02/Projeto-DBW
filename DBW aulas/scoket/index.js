const express = require("express");
const router = express.Router();
router.get("/sockettutorial", function (req, res) {
res.render("socket");
});

// 
const http = require("http");
const server = http.createServer(app);
const { Server } = require("socket.io");
const io = new Server(server)

server.listen(3000, function (err) {
    if (err){console.log(err)
    console.log("Server listening on PORT", 3000);
    }
});


let socketRoute = require("./routes/socketRoute");

app.use(socketRoute);

io.on("connection", function (socket) {
    console.log("a user connected");
    socket.on("chat", function (msg) {
    const paraCliente = {
    socketID: socket.id,
    mensagem: msg,
    };
    io.sockets.emit("clientChat", paraCliente); //everybody and me
    });
});

module.exports = router;
