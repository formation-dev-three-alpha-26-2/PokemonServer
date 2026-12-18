var mongoose = require('mongoose');


const connectMongo = () => {
mongoose
  .connect("mongodb://localhost:27017/pokemondb")
  .then(() => {
    console.log("mongodb connecté");
  })
  .catch((error) => {
    console.log(error);
  });

}




module.exports = connectMongo



//config de server avec database (mongoose.connect())
