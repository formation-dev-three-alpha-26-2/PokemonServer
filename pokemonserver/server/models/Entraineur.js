var mongoose = require("mongoose");

var EntaineurSchema = mongoose.Schema({
  nom : {
    type: String,
    required: true,
  },
  imageUrl: String,
});

var Entraineur = mongoose.model("entraineur" , EntaineurSchema)

module.exports = Entraineur;









// client : 

// liste de pokemons                                        posts : les informations de user
                                                          

//                                                          comments 
//                                                          likes 
                                                        
//  entaineur  : listet kes pokemons eli yrenni fhom 


//  one to many  /  un a plusieurs 

//  un entraineur posséde akthr mn pokemon 
//  un pokemon appartient a un entraineur 



//  user ynjm ykoun aandou barcha posts 
//  chqaue poste appartient a un user 


//  user ynjm yekteb brcha commentairet 

//  un commentaire appartient a un user






