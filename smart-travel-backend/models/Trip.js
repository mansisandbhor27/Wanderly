const mongoose = require("mongoose");

const tripSchema =
  new mongoose.Schema({

    destination: {
      type: String,
      required: true
    },

    budget: {
      type: Number,
      required: true
    },

    travelers: {
      type: Number,
      required: true
    },

    startDate: {
      type: String
    },

    endDate: {
      type: String
    },

    userEmail: {
      type: String,
      required: true
    }

});

const Trip =
  mongoose.model(
    "Trip",
    tripSchema
  );

module.exports = Trip;