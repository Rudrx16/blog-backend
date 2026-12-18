const Coupon = require("../model/coupon")

exports.getCoupon = async (req,res) => {
    try {
       const data = await Coupon.find() 
       res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:true,message:error.message})
    }
}

exports.postCoupon = async (req,res) => {
    try {
       const data = await Coupon.create(req.body) 
       res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:true,message:error.message})
    }
}

exports.putCoupon = async (req,res) => {
    try {
       const data = await Coupon.findByIdAndUpdate(req.params.id,req.body,{new:true}) 
       res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:true,message:error.message})
    }
}

exports.deleteCoupon = async (req,res) => {
    try {
       const data = await Coupon.findByIdAndDelete(req.params.id) 
       res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({errors:true,message:error.message})
    }
}