const express = require("express");

const router = express.Router();

const {
  protect,
  adminOnly
} = require("../middleware/authMiddleware");

router.get(
  "/admin",
  protect,
  adminOnly,
  (req, res) => {

    res.json({
      message: "Welcome Admin"
    });
  }
);

module.exports = router;