const connectDB = require('./server/config_db/db');
var path = require('path');
const methodOverride = require("method-override");
const express = require('express');
const app = express();

const http = require('http');
const server = http.createServer(app);
const {Server} = require("socket.io");
const io = new Server(server);


const PORT = 3000;


//Passport
const passport = require("passport");
const localStrategy = require("passport-local");
const session = require("express-session");
const User = require("./server/models/Users");


//express session
app.use(
    session(
        {
            secret : "a-tua-chave",
            resave: false,
            saveUninitialized:false,
        }
    )
);

//passport config
app.use(passport.initialize());
app.use(passport.session());

passport.use(new localStrategy(User.authenticate()));


passport.serializeUser(User.serializeUser());

passport.deserializeUser(User.deserializeUser());
//conectar a bd
connectDB();

app.use(express.urlencoded({extended: true}));
app.use(express.json());

app.set('view engine','ejs');
app.use(express.static(path.join(__dirname,'public')));


// Routes
const userRouter = require("./routes/UserRoute");
const ContactsRouter = require("./routes/ContactsRoute");
const outrasPaginasRouter = require('./routes/outrasPaginasRoute');
const AccountRouter = require('./routes/AccountRoute');
const { setUncaughtExceptionCaptureCallback } = require('process');


//Middleware para os gets e posts
app.use(userRouter);
app.use('/contacts', ContactsRouter );
app.use(outrasPaginasRouter);
app.use('/Account',AccountRouter);


const messages = [];
const onlineUsers = new Set();

io.on('connection', socket => {
    console.log(`user ${socket.id} connected`);

    // Adiciona o usuário atual à lista de usuários online
    onlineUsers.add(socket.id);

    // Envia todas as mensagens anteriores para o novo usuário
    messages.forEach(message => {
        socket.emit('message', message);
    });

    io.emit('onlineUsers', Array.from(onlineUsers));

    // Envia mensagem de entrada quando um usuário se conecta
    io.emit('message', `User ${socket.id.substring(0,5)} has joined`);

    socket.on('message', data => {
        console.log(data);
        io.emit('message', `${socket.id.substring(0,5)}: ${data}`);

        // Adiciona a nova mensagem ao array de mensagens
        messages.push(`${socket.id.substring(0,5)}: ${data}`);
    });

    // Lida com a desconexão do usuário
    socket.on('disconnect', () => {
        console.log(`user ${socket.id} disconnected`);

        // Remove o usuário desconectado da lista de usuários online
        onlineUsers.delete(socket.id);

        // Envia a lista atualizada de usuários online para todos os clientes
        io.emit('onlineUsers', Array.from(onlineUsers));

        // Envia mensagem de saída quando um usuário se desconecta
        io.emit('message', `User ${socket.id.substring(0,5)} has left`);
    });
});

server.listen(PORT, () => console.log(`Server is running on port ${PORT}`));