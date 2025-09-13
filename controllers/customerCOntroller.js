const customerModel = require("../model/customerModel")
const bycrpt = require("bcryptjs")

const createCustomer = async (req, res) => {
    try {
        const {name, email, phone, address, password} = req.body

        // cechk email
        const checkEmail = await customerModel.findOne({email})
        if(checkEmail){
            return res.status(500).send({error: "this email already exiest"})
        }

        // hash password    

        const hashPassword = await bycrpt.hash(password, 10)


        const newData = new customerModel({
            name,
            email,
            phone,
            address,
            password: hashPassword
        })

        const saveData = await newData.save()
        
        if(saveData){
           return res.send(saveData)
        }


    } catch (error) {
        console.log(error)
        res.status(400).json({error: "server error"})
    }
}

const customerLogin = async (req, res) => {
    try {
        const {email, password} = req.body

        // email check
        const checkEmail = await customerModel.findOne({email})
        if(!checkEmail){
            return res.status(500).send({error: "invalid email"})
        }

        const cechPassword = await bycrpt.compare(password, checkEmail.password)
        if(!cechPassword){
           return res.status(500).send({error: "invalid password"})
        }

        res.send({
            message: "Success login",
            customer: {
                name: checkEmail.name,
                email: checkEmail.email,
                phone: checkEmail.phone,
                address: checkEmail.address,
            }
        })

        // 
    } catch (error) {
        console.log(error)
        res.status(400).json({error: "server error"})
    }
}

const readCUstomer = async(req, res) => {
    const getCustomer = await customerModel.find().select("-password")
    if(getCustomer){
        res.send(getCustomer)
    }
}

module.exports= {createCustomer, customerLogin, readCUstomer}