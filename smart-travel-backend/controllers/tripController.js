const Trip =
  require("../models/Trip");

const saveTrip =
  async (req, res) => {

    try {

      const trip =
        await Trip.create(
          req.body
        );

      res.status(201).json({

        message:
          "Trip Saved 😎🔥",

        trip

      });

    } catch (error) {

      res.status(500).json({

        message:
          error.message

      });

    }

};
const getUserTrips =
async (req, res) => {

  try {

    const trips =
    await Trip.find({

      userEmail:
      req.params.email

    });

    res.status(200).json(
      trips
    );

  } catch (error) {

    res.status(500).json({

      message:
      error.message

    });

  }

};
const deleteTrip =
async (req, res) => {

  try {

    await Trip.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({

      message:
      "Trip Deleted 😎🔥"

    });

  } catch (error) {

    res.status(500).json({

      message:
      error.message

    });

  }

};
const updateTrip =
async (req, res) => {

  try {

    const updatedTrip =
    await Trip.findByIdAndUpdate(

      req.params.id,

      req.body,

      {
        new: true
      }

    );

    res.status(200).json({

      message:
      "Trip Updated 😎🔥",

      updatedTrip

    });

  } catch (error) {

    res.status(500).json({

      message:
      error.message

    });

  }

};
module.exports = {
  saveTrip,
  getUserTrips,
  deleteTrip,
  updateTrip
};