const express = require("express")
const customerController = require("../controllers/customerCOntroller")

const router = express.Router()

router.post("/create/customer", customerController.createCustomer)
router.post("/login/customer", customerController.customerLogin)
router.get("/read/customer", customerController.readCUstomer)

module.exports = router