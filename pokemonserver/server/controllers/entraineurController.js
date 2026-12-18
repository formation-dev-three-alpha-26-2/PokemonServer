const Entraineur = require("../models/Entraineur");
const Pokemon = require("../models/Pokemon");

const creationEntraineur = async (requete, reponse) => {
  try {
    await Entraineur.create(requete.body);

    reponse.status(201).send("entraineur crée");
  } catch (error) {
    reponse.status(500).send("fama mochkla");
  }
};

const ajouterUnentraineuraunPokemon = async (requete, reponse) => {
  try {
    const ids = requete.params;
    console.log(ids);

    let pokemon = await Pokemon.findById(ids.idpokemon);

    pokemon.entraineur = ids.identraineur;
    console.log(pokemon);

    await pokemon.save();

    reponse.status(200).send("le entraineur id est ajuté a pokemon");
  } catch (error) {
    reponse.status(500).send("fama mochkla");
  }
};

const afficherLespokemondunentraineur = async (requete, reponse) => {
  try {
    const pokemons = await Pokemon.find({
      entraineur: requete.params.entraineurid,
    });

    reponse.status(200).json(pokemons);
  } catch (error) {
    reponse.status(500).send("fama mochkla");
  }
};

module.exports = {
  creationEntraineur,
  ajouterUnentraineuraunPokemon,
  afficherLespokemondunentraineur
};
