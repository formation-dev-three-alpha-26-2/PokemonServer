var express = require('express');


const server = express();










var PORT = 3000;

server.listen(PORT,() => {
  console.log(`PokeMon server on http://localhost:${PORT}`);
});
