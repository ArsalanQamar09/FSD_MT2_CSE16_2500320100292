
const Product = require("../models/Product");

// 1. Add a new product
const addProduct = async (req, res) => {
    try {
        const { productName, category, price, stock, description } = req.body;

        if (!productName || !category || price === undefined || stock === undefined) {
            return res.status(400).json({
                message: "Please enter all required fields"
            });
        }

        if (price <= 0 || stock < 0) {
            return res.status(400).json({
                message: "Invalid price or stock"
            });
        }

        const product = await Product.create({
            productName,
            category,
            price,
            stock,
            description
        });

        res.status(201).json({
            message: "Product added successfully",
            product
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 2. Get all products
const getProducts = async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json(products);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 3. Get product by ID
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);

    } catch (error) {
        res.status(400).json({ message: "Invalid product ID" });
    }
};

// 4. Update product
const updateProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product updated successfully",
            product
        });

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// 5. Delete product
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully"
        });

    } catch (error) {
        res.status(400).json({ message: "Invalid product ID" });
    }
};

module.exports = {
    addProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
};
