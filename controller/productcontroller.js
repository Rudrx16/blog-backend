const Product = require("../model/product")

exports.getProduct = async (req,res) => {
    try {
       const data = await Product.find().populate(["category","coupon"])
       res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:true,message:error.message})
    }
}

exports.postProduct = async (req,res) => {
    try {
       const data = await Product.create(req.body) 
       res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:true,message:error.message})
    }
}

exports.putProduct = async (req,res) => {
    try {
       const data = await Product.findByIdAndUpdate(req.params.id,req.body,{new:true}) 
       res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:true,message:error.message})
    }
}

exports.deleteProduct = async (req,res) => {
    try {
       const data = await Product.findByIdAndDelete(req.params.id) 
       res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:true,message:error.message})
    }
}