const mongoose = require("mongoose")

const productSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    quantity: {
        type: Number,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    prImage: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["aviable", "out of stock"],
        default: "aviable"
    },
    category: {
        type: String,
        required: true
    }
})

// middelware
productSchema.pre("save", function (next) {
    this.status = this.quantity > 0 ? "aviable" : "out of stock"
    next()
})

productSchema.pre("updateOne", function (next) {
    const update = this.getUpdate();


    const quantity = update.$set?.quantity;

    if (quantity !== undefined) {
        update.$set.status = quantity > 0 ? "aviable" : "out of stock";
        this.setUpdate(update);
    }

    next();
});




module.exports = mongoose.model("product", productSchema)

