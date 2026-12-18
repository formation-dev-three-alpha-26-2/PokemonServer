const express = require("express");


const entraineurRouter = express.Router();

const {
 creationEntraineur , 
 ajouterUnentraineuraunPokemon , 
 afficherLespokemondunentraineur
} = require("../controllers/entraineurController");

entraineurRouter.route('/').post(creationEntraineur)

entraineurRouter.put("/:idpokemon/:identraineur" , ajouterUnentraineuraunPokemon)

entraineurRouter.get("/:entraineurid",afficherLespokemondunentraineur)
module.exports = entraineurRouter;
