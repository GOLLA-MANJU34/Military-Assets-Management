const router = require("express").Router();

const authenticate = require("../middleware/authMiddleware");

const authorize = require("../middleware/authorizeMiddleware");

const {
  createPurchase,
  getPurchases,
} = require("../controllers/purchaseController");

// create purchase
router.post(
  "/",

  authenticate,

  authorize(
    "Admin",

    "Logistics Officer"
  ),

  createPurchase
);

// get purchases
router.get(
  "/",

  authenticate,

  authorize(
    "Admin",

    "Logistics Officer"
  ),

  getPurchases
);

module.exports = router;
