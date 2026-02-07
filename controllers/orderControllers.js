const orderModel = require('../models/orderModel');
const productModel = require('../models/productModel');



// Create Order - /api/v1/order
exports.createOrder = async (req, res, next) => {

    console.log(req.body, "DATA");
    const cartItems = req.body;
    const amount = Number(cartItems.reduce((acc, item) => acc + item.product.price * item.qty, 0)).toFixed(2);
    console.log(amount, "AMOUNT");
    const status = 'Pending';

    const order = await orderModel.create({
        cartItems,
        amount,
        status,

    });

    // updating product stock reducing quantity after order is placed

    // cartItems.forEach(async (item) => {
    //     const product = await productModel.findById(item.product._id);
    //     product.stock -= item.qty;  // prod.stock = prod.stock - item.qty
    //     await product.save();
    // })


    res.json({
        success: true,
        order,
        message: 'ordered successfully',
    });
}