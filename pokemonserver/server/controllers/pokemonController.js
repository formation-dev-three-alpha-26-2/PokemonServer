const Pokemon = require("../models/Pokemon");

const createOne = async (req, res) => {
  try {
    console.log(req.body);

    await Pokemon.create(req.body);

    res.status(201).send("données enregistré");
  } catch (error) {
    res.status(500).send(error);
  }
};

const retrieve = async (req, res) => {
  try {
    let data = await Pokemon.find().populate("entraineur")

    res.status(200).json(data);
  } catch (error) {
    res.status(500).send(error);
  }
};

// const retrieve = (req, res) => {
//   Pokemon.find()
//     .then((reponse) => {
//       res.status(200).json(reponse);
//     })
//     .catch((error) => {
//       res.status(500).send(error);
//     });
// };

const retrieveOne = async (req, res) => {
  try {
    let data = await Pokemon.findById(req.params.id);

    res.status(200).json(data);
  } catch (error) {
    res.status(500).send(error);
  }
};

const updateOne = async (req, res) => {
  try {
    await Pokemon.findByIdAndUpdate(req.params.id, req.body);

    res.status(200).send("données modifié");
  } catch (error) {
    res.status(500).send(error);
  }
};

const deleteOne = async (req, res) => {
  try {
    await Pokemon.findByIdAndDelete(req.params.id);

    res.status(200).send("données supprimé");
  } catch (error) {
    res.status(500).send(error);
  }
};

module.exports = {
  retrieve,
  createOne,
  retrieveOne,
  deleteOne , 
  updateOne
};
