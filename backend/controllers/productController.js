import Product from "../models/product.js";

// Create a new product
export const createProduct = async (req, res) => {
    try {
        if (req.file) {
            req.body.image = req.file.path;
        }
        const product = await Product.create(req.body);
        res.json({
            message: 'Product created successfully',
            product,
        })
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

// Get all products
export const getProducts = async (req, res) => {
    try {
        const { search, category } = req.query;

        let filter = {};

        if (search)
            // Case-insensitive search (i)
            filter.title = { $regex: search, $options: 'i' };

        if (category) filter.category = category;

        const products = await Product.find(filter).sort({ createdAt: -1 });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

//Update a product
export const updateProduct = async (req, res) => {
    try {
        if (req.file) {
            req.body.image = req.file.path;
        }
        const updated = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true } // Return UPDATED document after change
            // w/o this monogoDB returns old product 
        );
        res.json({
            message: 'Product updated successfully',
            updated,
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
}

// Delete a product
export const deleteProduct = async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
}