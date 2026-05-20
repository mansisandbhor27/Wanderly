const Favorite =
require("../models/Favorite");

const addFavorite =
async (req, res) => {

  try {

    const favorite =
    await Favorite.create(
      req.body
    );

    res.status(201).json({

      message:
      "Favorite Added 😎🔥",

      favorite

    });

  } catch (error) {

    res.status(500).json({

      message:
      error.message

    });

  }

};

const getFavorites =
async (req, res) => {

  try {

    const favorites =
    await Favorite.find({

      userEmail:
      req.params.email

    });

    res.status(200).json(
      favorites
    );

  } catch (error) {

    res.status(500).json({

      message:
      error.message

    });

  }

};

const deleteFavorite =
async (req, res) => {

  try {

    await Favorite.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({

      message:
      "Favorite Deleted 😎🔥"

    });

  } catch (error) {

    res.status(500).json({

      message:
      error.message

    });

  }

};

module.exports = {

  addFavorite,

  getFavorites,

  deleteFavorite

};