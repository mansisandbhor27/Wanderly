const mongoose =
require("mongoose");

const favoriteSchema =
new mongoose.Schema({

  title: {
    type: String,
    required: true
  },

  image: {
    type: String,
    required: true
  },

  location: {
    type: String,
    required: true
  },

  userEmail: {
    type: String,
    required: true
  }

});

module.exports =
mongoose.model(
  "Favorite",
  favoriteSchema
);