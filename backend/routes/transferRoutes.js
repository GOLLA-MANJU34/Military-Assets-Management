const router = require("express").Router();

const authenticate = require("../middleware/authMiddleware");

const authorize = require("../middleware/authorizeMiddleware");

const {
  transferAsset,
  getTransfers,
} = require("../controllers/transferController");

// transfer asset
router.post(
  "/",

  authenticate,

  authorize(
    "Admin",

    "Logistics Officer"
  ),

  transferAsset
);

// get transfer history
router.get(
  "/",

  authenticate,

  authorize(
    "Admin",

    "Base Commander",

    "Logistics Officer"
  ),

  getTransfers
);

module.exports = router;
