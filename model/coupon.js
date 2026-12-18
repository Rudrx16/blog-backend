const mongoose = require("mongoose")

const couponSchema = new mongoose.Schema({
    code:{
        type:String,
        required:true
    },
    discountType:{
        type:String,
        required:true
    },
    discountValue:{
        type:Number,
        required:true
    }
},{
    timestamps:true
})

module.exports = mongoose.model("coupon",couponSchema)