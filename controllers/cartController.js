
const Cart = require("../models/cart");

const addToCart = async (req, res) => {
    try {
        const { userName, productId, quantity } = req.body;

        if (!userName || !productId || !quantity || quantity < 1) {
            return res.status(400).json({
                message: "Invalid cart details"
            });
        }

        const cart = await Cart.create({
            userName,
            productId,
            quantity
        });

        res.status(201).json(cart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getCart = async (req, res) => {
    try {
        const cart = await Cart.find({
            userName: req.params.userName
        }).populate("productId");

        res.status(200).json(cart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateCart = async (req, res) => {
    try {
        const cart = await Cart.findByIdAndUpdate(
            req.params.id,
            { quantity: req.body.quantity },
            { new: true, runValidators: true }
        );

        if (!cart) {
            return res.status(404).json({
                message: "Cart item not found"
            });
        }

        res.status(200).json(cart);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteCart = async (req, res) => {
    try {
        const cart = await Cart.findByIdAndDelete(req.params.id);

        if (!cart) {
            return res.status(404).json({
                message: "Cart item not found"
            });
        }

        res.status(200).json({
            message: "Item removed successfully"
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    addToCart,
    getCart,
    updateCart,
    deleteCart
};
