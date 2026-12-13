import express from "express";
import { getAllUsers, getUserProfile, getUsersByRole, addUser, updateUser } from "../Controller/userController.js";
const route = express.Router();

//create the endpoint

route.get("/all-users", getAllUsers)
route.get("/:id", getUserProfile)
route.get("/role/:role", getUsersByRole)
route.post("/add-user", addUser)
route.put("/update-user", updateUser)

export default route