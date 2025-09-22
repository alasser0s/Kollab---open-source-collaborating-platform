const net = require("net");

const port = parseInt(process.env.PORT || "3000", 10);
const host = "127.0.0.1";

const socket = net.createConnection({ port, host });

const timeout = setTimeout(() => {
  socket.destroy();
  process.exit(1);
}, 5000);

socket.once("connect", () => {
  clearTimeout(timeout);
  socket.end();
  process.exit(0);
});

socket.once("error", () => {
  clearTimeout(timeout);
  process.exit(1);
});
