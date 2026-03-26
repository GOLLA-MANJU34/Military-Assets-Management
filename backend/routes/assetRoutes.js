const router = require("express").Router();

const authenticate = require("../middleware/authMiddleware");

const authorize = require("../middleware/authorizeMiddleware");

const {
  createAsset,
  getAssets,
  getAssetById,
  deleteAsset,
} = require("../controllers/assetController");

// create asset
router.post(
  "/",

  authenticate,

  authorize("Admin", "Logistics Officer"),

  createAsset
);

// get all assets
router.get(
  "/",

  authenticate,

  authorize(
    "Admin",

    "Base Commander",

    "Logistics Officer"
  ),

  getAssets
);

// get single asset
router.get(
  "/:id",

  authenticate,

  authorize(
    "Admin",

    "Base Commander",

    "Logistics Officer"
  ),

  getAssetById
);

// delete asset
router.delete(
  "/:id",

  authenticate,

  authorize("Admin"),

  deleteAsset
);

module.exports = router;
