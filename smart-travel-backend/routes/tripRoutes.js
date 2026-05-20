const express =
require("express");

const router =
express.Router();
const protect =
require(
  "../middleware/authMiddleware"
);
const {
  saveTrip,
  getUserTrips,
  deleteTrip,
   updateTrip
} = require(
  "../controllers/tripController"
);

router.post(
  "/save",
  protect,
  saveTrip
);

router.get(
  "/:email",
  getUserTrips
);
router.delete(
  "/:id",
  protect,
  deleteTrip
);
router.put(
  "/:id",
  protect,
  updateTrip
);

module.exports =
router;