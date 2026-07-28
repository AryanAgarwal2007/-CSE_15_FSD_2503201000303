//process.on("exit", function () {
//  console.log("good");
//});

const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

eventEmitter.on("lunch", () => {
  console.log("Welcome");
});

eventEmitter.emit("lunch");
eventEmitter.emit("lunch");
