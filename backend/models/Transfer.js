const mongoose = require("mongoose");

const transferSchema = new mongoose.Schema({
  asset: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Asset",
  },
  fromBase: String,
  toBase: String,
  quantity: Number,
  date: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Transfer", transferSchema);
