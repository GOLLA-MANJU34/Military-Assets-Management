const Purchase = require("../models/Purchase");

const Asset = require("../models/Asset");

exports.createPurchase = async (req, res) => {
  try {
    const { asset, quantity, base } = req.body;

    const purchase = await Purchase.create({
      asset,
      quantity,
      base,
    });

    await Asset.findByIdAndUpdate(
      asset,

      {
        $inc: { quantity },
      }
    );

    res.status(201).json({
      success: true,
      data: purchase,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getPurchases = async (req, res) => {
  try {
    const purchases = await Purchase.find()
    .populate("asset");

    res.json({
      success: true,
      data: purchases,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
