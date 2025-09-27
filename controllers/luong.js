const getAllEmployees = async (req, res) => {
  res.send("GET all employees from chamcong controller");
};

const getEmployeeById = async (req, res) => {
  const { id } = req.params;
  res.send("GET employee by id: " + id + " from chamcong controller");
};

const updateEmployee = async (req, res) => {
  res.send("PATCH update employee from chamcong controller");
};

export default {
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
};
