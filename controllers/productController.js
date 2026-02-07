const ProductModel = require('../models/productModel')


// getting all products api - /api/v1/products
exports.getProducts = async (req, res, next) => {

    const products = await ProductModel.find({});

    res.json({
        success: true,
        products,
    });
}

// getting single product api - /api/v1/products/:id
exports.getSingleProduct = async (req, res, next) => {
    try {
        const product = await ProductModel.findById(req.params.id);
        res.json({
            success: true,
            product,
        });

    } catch (error) {
        res.status(404).json({
            success: false,
            message: 'unable to get product with that id'
        })
    }
}