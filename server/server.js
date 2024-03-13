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
  `mongodb+srv://willemkeppens:Gp7hBbyMNr7C7J0p@survey.79xm7o7.mongodb.net/`
);

const answerModel = new mongoose.Schema({
  name: String,
  description: String,
});

const AnswerModel = mongoose.model("Answers", answerModel);

// Get results
app.get("/api/results", async (req, res) => {
  const myData = await AnswerModel.find();
  res.json(myData);
});

// Add result
app.post("/api/results", async (req, res) => {
    console.log("add user");
  const newAnswer = new AnswerModel ({
    name: req.body.name,
    description: req.body.description
  })
  await newAnswer.save();
  res.json(newAnswer);
});
