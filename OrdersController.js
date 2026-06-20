const ordersModel = require("../Models/ordersModel");

// 🛒 CREATE ORDER
const createOrder = async (req, res) => {
  try {
    const result = await ordersModel.createOrder(req.body);

    res.json(result);

  } catch (err) {

    console.log(err);

    res.status(500).send(err.message);
  }
};

// 📄 ACTIVE ORDER
const getActiveOrder = async (req, res) => {
  try {

    const order =
      await ordersModel.getActiveOrder(req.params.id);

    res.json(order || null);

  } catch (err) {

    console.log(err);

    res.status(500).send(err.message);
  }
};

// 📋 ALL ACTIVE ORDERS
const getAllActiveOrders = async (req, res) => {
  try {

    const data =
      await ordersModel.getAllActiveOrders();

    res.json(data);

  } catch (err) {

    console.log(err);

    res.status(500).send(err.message);
  }
};

// ❌ CANCEL ORDER
const cancelOrder = async (req, res) => {
  try {

    await ordersModel.cancelOrder(req.params.id);

    res.json({
      success: true
    });

  } catch (err) {

    console.log(err);

    res.status(500).send(err.message);
  }
};

module.exports = {
  createOrder,
  getActiveOrder,
  getAllActiveOrders,
  cancelOrder
};