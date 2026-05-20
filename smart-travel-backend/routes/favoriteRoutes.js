const express =
require("express");

const router =
express.Router();

const protect =
require(
  "../middleware/authMiddleware"
);

const {

  addFavorite,

  getFavorites,

  deleteFavorite

} = require(

  "../controllers/favoriteController"

);

router.post(
  "/add",
  protect,
  addFavorite
);

router.get(
  "/:email",
  protect,
  getFavorites
);

router.delete(
  "/:id",
  protect,
  deleteFavorite
);

module.exports =
router;