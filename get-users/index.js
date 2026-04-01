require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const routes = require('./routes/get-user-routes')

const app = express();
app.use(express.json());
app.use("/api/v1", routes);

mongoose
  .connect(process.env.MongoDB_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch((err) => console.log(err));
