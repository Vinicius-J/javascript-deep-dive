//* Node.js é orientado a eventos, onde objetos, ou "emissores", emitem eventos nomeados que fazem com que o objeto de função ("ouvintes") sejam chamados
//* EventEmitter() => oferece a possibilidade de cirar e gerenciar eventos personalizados
const EventEmitter = require("events");

const myEmitter = new EventEmitter();

myEmitter.on("greet", () => {
  console.log("Hello there!");
});

myEmitter.emit("greet");

//* emit() => usado para emitir um novo evento
const eventEmitter = new EventEmitter();

const myEventHandler = function () {
  console.log("I hear a scream!");
};

eventEmitter.on("scream", myEventHandler);
eventEmitter.emit("scream");

//* padrões comuns de EventEmitter()
//? passar argumentos para manipuladores de eventos
const emitter = new EventEmitter();

emitter.on("userJoined", (username, userId) => {
  console.log(`${username} (${userId}) has joined the chat`);
});

emitter.emit("userJoined", "Vinícius", 33);

//? lidar com eventos apenas uma vez
const emitter2 = new EventEmitter();

emitter2.once("connection", () => {
  console.log("First connection established");
});

emitter2.emit("connection");
emitter2.emit("connection");

//? tratamento de erros
const emitter3 = new EventEmitter();

emitter3.on("error", (err) => {
  console.log("An error occurred:", err.message);
});

emitter3.emit("error", new Error("Something went wrong"));

//* melhores práticas
//? sempre trate os erros
emitter3.on("error", (err) => {
  console.log("An error occurred:", err.message);
});

//? use funções nomeadas para identificar
function handleData(data) {
  console.log("Received data:", data);
}
myEmitter.on("data", handleData);
myEmitter.emit("data", { fName: "Vinícius", age: 24 });

//? limpar ouvintes
const listener = () => console.log("Event occurred");
myEmitter.on("event", listener);
myEmitter.emit("event");
myEmitter.off("event", listener);
