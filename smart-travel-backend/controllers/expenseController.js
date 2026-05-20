const Expense =
require("../models/Expense");

const addExpense =
async (req, res) => {

  try {

    const expense =
    await Expense.create(
      req.body
    );

    res.status(201).json({

      message:
      "Expense Added 😎🔥",

      expense

    });

  } catch (error) {

    res.status(500).json({

      message:
      error.message

    });

  }

};

const getExpenses =
async (req, res) => {

  try {

    const expenses =
    await Expense.find({

      userEmail:
      req.params.email

    });

    res.status(200).json(
      expenses
    );

  } catch (error) {

    res.status(500).json({

      message:
      error.message

    });

  }

};

const deleteExpense =
async (req, res) => {

  try {

    await Expense.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({

      message:
      "Expense Deleted 😎🔥"

    });

  } catch (error) {

    res.status(500).json({

      message:
      error.message

    });

  }

};
const updateExpense =
async (req, res) => {

  try {

    const updatedExpense =
    await Expense.findByIdAndUpdate(

      req.params.id,

      req.body,

      {
        new: true
      }

    );

    res.status(200).json({

      message:
      "Expense Updated 😎🔥",

      updatedExpense

    });

  } catch (error) {

    res.status(500).json({

      message:
      error.message

    });

  }

};

module.exports = {

  addExpense,

  getExpenses,

  deleteExpense,
  
  updateExpense
};