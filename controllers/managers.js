import { body, validationResult } from "express-validator";
const login = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { email, password } = req.body;
  res.send("POST login manager" + email + " " + password);
};

const register = async (req, res) => {
  res.send("POST register manager");
};

const getAllEmployees = async (req, res) => {
  res.send("GET all employees from managers controller");
};

const getEmployeeById = async (req, res) => {
  const { id } = req.params;
  res.send("GET employee by id: " + id + " from managers controller");
};

const updateEmployee = async (req, res) => {
  res.send("PATCH update employee from managers controller");
};

const insertEmployee = async (req, res) => {
  res.send("POST insert employee from managers controller");
};

const deleteEmployee = async (req, res) => {
  res.send("POST delete employee from managers controller");
};

export default {
  login,
  register,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  insertEmployee,
  deleteEmployee,
};
