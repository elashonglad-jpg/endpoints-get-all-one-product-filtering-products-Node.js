import express from "express";
import { getAllOrders } from "../Controller/orderController.js"

const route = express.Router()

//endpoint routes
route.get("/all", getAllOrders)//http://localhost:3001/orders/all

export default route