const Transfer = require("../models/Transfer");

const Asset = require("../models/Asset");

exports.transferAsset = async (req, res) => {
  try {
    const { asset, quantity, fromBase, toBase } = req.body;

    const existingAsset = await Asset.findById(asset);

    if (existingAsset.quantity < quantity) {
      return res.status(400).json({
        success: false,
        message: "Not enough stock",
      });
    }

    existingAsset.quantity -= quantity;

    await existingAsset.save();

    await Asset.create({
      assetName: existingAsset.assetName,

      category: existingAsset.category,

      quantity,

      base: toBase,
    });

    const transfer = await Transfer.create({
      asset,
      quantity,
      fromBase,
      toBase,
    });

    res.json({
      success: true,
      data: transfer,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getTransfers = async (req, res) => {
  try {
    const transfers = await Transfer.find()
    .populate("asset");

    res.json({
      success: true,
      data: transfers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
