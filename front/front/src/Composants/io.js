const socket = new WebSocket("ws://localhost:8081");

socket.onopen = () => {
  console.log("Connecté au serveur Go ✅");
};

socket.onmessage = (event) => {
  console.log("Message reçu:", event.data);
};

socket.send("Hello depuis React!");
