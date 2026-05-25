const express = require("express");

const router = express.Router();

const Cart = require("../models/Cart");

router.post("/add", async (req, res) => {

  try {

    const cartItem = await Cart.create(req.body);

    res.status(201).json({
      message: "Added To Cart",
      cartItem
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
});

router.get("/", async (req, res) => {

  try {

    const cartItems = await Cart.findAll();

    res.json(cartItems);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
});

router.delete("/:id", async (req, res) => {

  try {

    const cartItem = await Cart.findByPk(req.params.id);

    if (!cartItem) {

      return res.status(404).json({
        message: "Cart Item Not Found"
      });
    }

    await cartItem.destroy();

    res.json({
      message: "Item Removed"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;