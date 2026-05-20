const express =
require("express");

const router =
express.Router();

const protect =
require(
  "../middleware/authMiddleware"
);

const {

  addExpense,

  getExpenses,

  deleteExpense,

  updateExpense
  
} = require(

  "../controllers/expenseController"

);

router.post(
  "/add",
  protect,
  addExpense
);

router.get(
  "/:email",
  protect,
  getExpenses
);

router.delete(
  "/:id",
  protect,
  deleteExpense
);
router.put(
  "/:id",
  protect,
  updateExpense
);

module.exports =
router;