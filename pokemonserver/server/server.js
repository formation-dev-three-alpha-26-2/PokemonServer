var express = require('express');
const connectMongo = require("./db/config")
const pokemonRouter = require ("./routers/pokemonRouter")
const entraineurRouter = require("./routers/EntraineurRouter")
const server = express();


connectMongo()

server.use(express.json())

server.use("/pokemon" , pokemonRouter)
server.use("/entraineur" , entraineurRouter)












var PORT = 3000;

server.listen(PORT,() => {
  console.log(`PokeMon server on http://localhost:${PORT}`);
});
