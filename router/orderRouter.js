const express = require("express")
const orderContrroler = require("../controllers/orderController")

const router = express.Router()

router.post("/create/order", orderContrroler.createOrder)
router.get("/read/order", orderContrroler.readOrder)
router.get("/getIncome/order", orderContrroler.getTotalIncome)
router.get("/getTopCustomer/order", orderContrroler.getTopCUstomer)

module.exports = router