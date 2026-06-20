const mothersModel = require("../Models/mothersModel");

// 👩 dashboard
const getDashboard = async (req, res) => {
  try {
    console.log("Dashboard param =", req.params.id);
    const data = await mothersModel.getFullDashboardByMotherId(req.params.id);
    res.send(data);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// 👩 all mothers
const getAllMothers = async (req, res) => {
  try {
    const data = await mothersModel.getAllMothers();
    res.send(data);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// 📅 schedule
const getSchedule = async (req, res) => {
  try {
    const data = await mothersModel.getSchedule(req.params.id);
    res.send(data);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// 💊 task
const creatMotherTask = async (req, res) => {
  try {

    console.log(req.body);

    const result = await mothersModel.creatMotherTask({
      mother_id: req.params.id,
      ...req.body
    });

    res.send(result);

  } catch (err) {
    console.log(err);
    res.status(500).send(err.message);
  }
};

// 👶 baby (פעם אחת בלבד)
const updateBaby = async (req, res) => {
  try {
    const result = await mothersModel.updateBaby(req.params.id, req.body);
    res.send(result);
  } catch (err) {
    res.status(500).send(err.message);
  }
};
const updateMotherTreatmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, type } = req.body;

    if (type === "treatment") {
      await mothersModel.updateMotherTreatmentStatus(id, status);
    }

    if (type === "appointment") {
      await mothersModel.updateAppointmentStatus(id, status);
    }

    res.send({ success: true });

  } catch (err) {
    console.log(err);
    res.status(500).send(err.message);
  }
};
module.exports = {
  getDashboard,
  getAllMothers,
  getSchedule,
  creatMotherTask,
  updateBaby,
  updateMotherTreatmentStatus
};