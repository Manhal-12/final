const orderModel = require("../model/orderModel")
const productModel = require("../model/productModel")

// Create new order (multi-product)
const createOrder = async (req, res) => {
  try {
    const { customer, products } = req.body;

    if (!products || products.length === 0) {
      return res.status(400).json({ message: "Products are required" });
    }

    let totalAmount = 0;
    let orderProducts = [];

    // Hubi product kasta
    for (let item of products) {
      const product = await productModel.findById(item.productId);
      if (!product) {
        return res.status(404).json({ message: `Product not found: ${item.productId}` });
      }

      // Hubi stock
      if (item.quantity > product.quantity) {
        return res.status(400).json({ message: `Not enough stock for ${product.name}` });
      }

      // Xisaabi
      const price = product.price;
      const total = price * item.quantity;
      totalAmount += total;

      // Update product quantity
      product.quantity -= item.quantity;
      await product.save();

      // Push to order products
      orderProducts.push({
        productId: product._id,
        quantity: item.quantity,
        price,
        total
      });
    }

    if(!customer){
      return res.status(500).json({message: "customer is required"})
    }

    // Save order
    const order = new orderModel({
      customer,
      products: orderProducts,
      totalAmount,
    });

    await order.save();

    res.status(201).json({ message: "Order created successfully", order });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


const readOrder = async (req, res) => {
    const getOrderData = await orderModel.find().populate("products.productId", "name price");
    if(getOrderData){
        res.send(getOrderData)
    }
}

// total income
const getTotalIncome = async (req, res) => {
  const totalAmount = await orderModel.aggregate([
    {
      $group: {_id: null, totalIncome: {$sum: "$totalAmount"}}
    }
  ])
  if(totalAmount){
    res.send(totalAmount)
  }
}

const getTopCUstomer = async (req, res) => {
  const topCutomer = await orderModel.aggregate([
    {
      $group: {
        _id: "$customer",
        totalSpent: {$sum: "$totalAmount"},
        orderCount: {$sum: 1}
      }
    },
    {$sort: {totalSpent: -1}},
    {$limit: 5}
  ])

  if(topCutomer.length === 0){
    return res.status(404).json({message: "No customer found"})
  }

  res.json(
    topCutomer.map(item => ({
      customer: item._id,
      totalSpent: item.totalSpent,
      orderCount: item.orderCount
    }))
  )
}


module.exports = {createOrder, readOrder, getTotalIncome, getTopCUstomer}