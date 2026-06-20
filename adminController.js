const adminModel = require("../Models/adminModel");

const getAllUsers = async (req, res) => {
  try {
    const data = await adminModel.getAllUsers();
    res.send(data);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

const updateUser = async (req, res) => {
    try {
      const result =
        await adminModel.updateUser(
          req.params.id,
          req.body
        );
  
      res.send(result);
    } catch (err) {
      res.status(500).send(err.message);
    }
  };

  const creatUser = async (req, res) => {
    try {
      const result =
        await adminModel.creatUser(req.body);
  
      res.send(result);
    } catch (err) {
      res.status(500).send(err.message);
    }
  };

  // 🏠 רשימת חדרים
const getRooms = async (req, res) => {
    try {
      const data = await adminModel.getAllRooms();
      res.send(data);
    } catch (err) {
      res.status(500).send(err.message);
    }
  };
  
  // ➕ חדר חדש
  const creatRoom = async (req, res) => {
    try {
      const result = await adminModel.creatRoom(req.body);
      res.send(result);
    } catch (err) {
      res.status(500).send(err.message);
    }
  };
  
  // 🔄 סטטוס חדר
  const updateStatus = async (req, res) => {
    try {
      await adminModel.updateRoomStatus(req.params.id, req.body.status);
      res.send({ success: true });
    } catch (err) {
      res.status(500).send(err.message);
    }
  };

  const getTreatments = async (req, res) => {
    try {
      const data = await adminModel.getAllTreatments();
      res.send(data);
    } catch (err) {
      res.status(500).send(err.message);
    }
  };
  
  const creatTreatment = async (req, res) => {
    try {
      const result = await adminModel.creatTreatment(req.body);
      res.send(result);
    } catch (err) {
      res.status(500).send(err.message);
    }
  };
  
  const updateTreatment = async (req, res) => {
    try {
      const result = await adminModel.updateTreatment(req.params.id, req.body);
      res.send(result);
    } catch (err) {
      res.status(500).send(err.message);
    }
  };

  const getActiveOrders = async (req, res) => {
    try {
      const data = await adminModel.getActiveOrders();
      res.send(data);
    } catch (err) {
      res.status(500).send(err.message);
    }
  };
  
  const getHistoryOrders = async (req, res) => {
    try {
      const data = await adminModel.getHistoryOrders();
      res.send(data);
    } catch (err) {
      res.status(500).send(err.message);
    }
  };
module.exports = {
  getAllUsers,
  updateUser,
  creatUser,
  getRooms,
  creatRoom,
  updateStatus,
  getTreatments,
  creatTreatment,
  updateTreatment,
  getActiveOrders,
  getHistoryOrders
};