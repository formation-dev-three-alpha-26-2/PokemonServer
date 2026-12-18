var mongoose = require("mongoose");

var pokemonSchema = mongoose.Schema({
  number: {
    type: Number,
    required: true,
  },

  name: String,

  types: String,
  imageUrl: String,
  entraineur: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "entraineur",
  },
});

var Pokemon = mongoose.model("pokemon", pokemonSchema);

module.exports = Pokemon;
