import mongoose, { Schema } from "mongoose";

const AttendanceSchema = new Schema({
  id: { type: String, required: true },
  date: { type: String, required: true },
  checkIn: { type: String, required: true },
  checkOut: { type: String, required: true },
  break: { type: String, required: true },
  workingHours: { type: String, required: true },
  status: { type: String, required: true },
});

const EmployeeSchema = new Schema({
  firstname: { type: String, required: true },
  lastname: { type: String, required: true },
  name: { type: String, required: true },
  img: { type: String },
  department: { type: String, required: true },
  status: { type: String, required: true },
  email: { type: String, required: true },
  mobilenumber: { type: String, required: true },
  address: { type: String, required: true },
  marriedstatus: { type: String, required: true },
  gender: { type: String, required: true },
  city: { type: String, required: true },
});

const Employee = mongoose.model("employee", EmployeeSchema);
export default Employee;
