import { WebSocketServer } from "ws"; 

const wss = new WebSocketServer({ port: 8080 });

// Connect to the WebSocket server

wss.on("connection", (socket, request) => {

});