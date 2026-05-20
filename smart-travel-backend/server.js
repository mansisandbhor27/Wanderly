require("dotenv").config();

const express = require("express");

const cors = require("cors");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");

const tripRoutes =
  require("./routes/tripRoutes");
connectDB();

const favoriteRoutes =
require(
  "./routes/favoriteRoutes"
);

const expenseRoutes =
require(
  "./routes/expenseRoutes"
);

const app = express();

app.use(cors());


app.get("/", (req, res) => {
  res.send("API Running 😎🔥");
});
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use(
  "/api/trips",
  tripRoutes
);

app.use(

  "/api/favorites",

  favoriteRoutes

);
app.use(

  "/api/expenses",

  expenseRoutes

);
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});