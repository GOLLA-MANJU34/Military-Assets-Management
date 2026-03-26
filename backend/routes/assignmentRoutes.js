const router = require("express").Router();

const authenticate = require("../middleware/authMiddleware");

const authorize = require("../middleware/authorizeMiddleware");

const {
  assignAsset,
  getAssignments,
} = require("../controllers/assignmentController");

// assign asset
router.post(
  "/",

  authenticate,

  authorize(
    "Admin",

    "Base Commander"
  ),

  assignAsset
);

// get assignment history
router.get(
  "/",

  authenticate,

  authorize(
    "Admin",

    "Base Commander",

    "Logistics Officer"
  ),

  getAssignments
);

module.exports = router;
