const express = require("express")
const productController = require("../controllers/productControllers")
const uploadImage = require("../middleware/uploadImage")

const router = express.Router()

router.post("/create/product", uploadImage.single("img"), productController.createProduct)
router.put("/update/product/:id", uploadImage.single("img"), productController.updateProduct)
router.post("/read/product", productController.readProduct)
router.get("/readC/product", productController.readcategory)
router.get("/read/singleProduct/:id", productController.readProductSingle)
router.delete("/delete/product/:id", productController.deleteProduct)

module.exports = router