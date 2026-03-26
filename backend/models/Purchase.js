const mongoose = require("mongoose");

const purchaseSchema = new mongoose.Schema(
  {
    asset: {
      type: mongoose.Schema.Types.ObjectId,

      ref: "Asset",
    },

    quantity: Number,

    base: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Purchase", purchaseSchema);
