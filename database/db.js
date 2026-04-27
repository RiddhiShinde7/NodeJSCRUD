const mongoose = require("mongoose");
mongoose
  .connect("mongodb://localhost:27017/cdac")
  .then(() => console.log("Connected!"));
