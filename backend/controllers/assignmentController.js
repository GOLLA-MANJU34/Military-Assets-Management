const Assignment = require("../models/Assignment");

const Asset = require("../models/Asset");

exports.assignAsset = async (req, res) => {
  try {
    const { asset, quantity, assignedTo, base } = req.body;

    const existingAsset = await Asset.findById(asset);

    if (existingAsset.quantity < quantity) {
      return res.status(400).json({
        success: false,
        message: "Insufficient stock",
      });
    }

    existingAsset.quantity -= quantity;

    await existingAsset.save();

    const assignment = await Assignment.create({
      asset,
      quantity,
      assignedTo,
      base,
    });

    res.json({
      success: true,
      data: assignment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find()
    .populate("asset");

    res.json({
      success: true,
      data: assignments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
