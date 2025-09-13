const productModel = require("../model/productModel")

const createProduct = async (req, res) => {
    try {
        const newData = productModel({
            name: req.body.name,
            quantity: req.body.quantity,
            price: req.body.price,
            category: req.body.category,
            prImage: req.file.filename,
        })
        const saveData = await newData.save()
        if (saveData) {
            res.send(saveData)
        }
    } catch (error) {
        res.status(500).send("error consonle")
    }
}

// read 
const readProduct = async (req, res) => {
    const {category} = req.body || {}

    let filterData = {}

    if(category){
        filterData = {category}
    }
    const getData = await productModel.find(filterData)
    if (getData) {
        res.send(getData)
    }
}

const readcategory = async (req, res) => {
    const getData = await productModel.find({"category": "laptops"})
    if(getData){
        res.send(getData)
    }

}

// read single
const readProductSingle = async (req, res) => {
    const getSingleData = await productModel.findById(req.params.id)
    if (getSingleData) {
        res.send(getSingleData)
    }
}

// update
const updateProduct = async (req, res) => {
    try {
        const {name, quantity, price, category} = req.body
        const putData = await productModel.updateOne(
            { _id: req.params.id },
            {
                $set: {
                    name: name,
                    quantity: quantity,
                    price: price,
                    category: category,
                    prImage: req.file ? req.file.filename : undefined
                }
            },
            
        )
        if(putData){
            res.send("success update")
        }
    } catch (error) {
        console.log(error)
    }
}


// delete

const deleteProduct = async(req, res) => {
    const removeProduct = await productModel.deleteOne({_id: req.params.id})
    if(removeProduct){
        res.send("success deleted")
    }
}

module.exports = { createProduct, readcategory, readProduct, updateProduct, readProductSingle, deleteProduct }