const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
require("dotenv").config();
app.use(cors());
app.use(express.json());

// Start the server
app.listen(3000, () => {
  console.log("Server started");
});

mongoose.connect(
  `mongodb+srv://[enter connection string here]/`
);

const answerModel = new mongoose.Schema({any: {}}, {strict: false});

const AnswerModel = mongoose.model("Answers", answerModel);

// Get results
app.get("/api/results", async (req, res) => {
  const myData = await AnswerModel.find();
  res.json(myData);
});

// Add result
app.post("/api/results", async (req, res) => {
    console.log(req);
  const newAnswer = new AnswerModel ({
    data: req.body.data,
  })
  await newAnswer.save();
  res.json(newAnswer);
});
