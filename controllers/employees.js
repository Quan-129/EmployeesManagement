import { body, validationResult } from "express-validator";

const login = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { email, password } = req.body;
  res.send("POST login employee" + email + " " + password);
};

const register = async (req, res) => {
  res.send("POST register employee");
};

const getAllEmployees = async (req, res) => {
  res.send("GET all employees from employees controller");
};

const getEmployeeById = async (req, res) => {
  res.send(
    "GET employee with id " + req?.params?.id ??
      "" + " from employees controller"
  );
};

const updateEmployee = async (req, res) => {
  res.send("PATCH update employee from employees controller");
};

export default {
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  login,
  register,
};
