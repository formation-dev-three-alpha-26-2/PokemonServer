const express = require("express");
const limit = require("../middleware/limiter");

const pokemonRouter = express.Router();

const {
  retrieve,
  createOne,
  retrieveOne,
  deleteOne,
  updateOne,
} = require("../controllers/pokemonController");

pokemonRouter.route('/').get(retrieve).post(createOne)
pokemonRouter.route("/:id").get(retrieveOne).delete(deleteOne).put(updateOne);

// nafs lhaja
// pokemonRouter.get("/", limit, retrieve);
// pokemonRouter.post("/" , createOne)

module.exports = pokemonRouter;
