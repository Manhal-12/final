const multer = require("multer")

const storeimage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "document")
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname)
    }
})


const uploadImage = multer({
    storage: storeimage
})

module.exports = uploadImage