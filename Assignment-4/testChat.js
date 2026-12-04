
const { io } = require("socket.io-client");

const token = process.env.TOKEN;

const socket = io("http://localhost:5000", {
    auth: {
        token: token
    }
});

socket.on("connect", () => {
    console.log("Connected to Secure Chat!");
    console.log("Socket ID:", socket.id);

    socket.emit("chat:message", {
        message: "Hello! This is my first real-time chat message."
    });
});

socket.on("chat:message", (data) => {
    console.log("New Message Received:", data);
});

socket.on("chat:error", (error) => {
    console.log("Chat Error:", error.message);
});

socket.on("connect_error", (error) => {
    console.log("Connection Error:", error.message);
});
