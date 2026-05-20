const mongoose =
require("mongoose");

const expenseSchema =
new mongoose.Schema({

  amount: {
    type: Number,
    required: true
  },

  category: {
    type: String,
    required: true
  },

  trip: {
    type: String,
    required: true
  },

  date: {
    type: Date,
    default: Date.now
  },

  userEmail: {
    type: String,
    required: true
  }

});

module.exports =
mongoose.model(
  "Expense",
  expenseSchema
);