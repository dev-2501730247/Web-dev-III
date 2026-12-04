
const { io } = require("socket.io-client");

const token = process.env.TOKEN;

const socket = io("http://localhost:5000", {
    auth: { token: token }
});

socket.on("connect", () => {
    console.log("Student 2 Connected!");
});

socket.on("chat:message", (data) => {
    console.log("Message received:", data);
});

socket.on("connect_error", (error) => {
    console.log("Connection Error:", error.message);
});
