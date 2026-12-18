const mongoose = require("mongoose")

const productSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    description:{
        type:String
    },
    category:{
        type:mongoose.SchemaTypes.ObjectId,
        ref:"category"
    },
    coupon:{
        type:mongoose.SchemaTypes.ObjectId,
        ref:"coupon"
    }
},{
    timestamps:true
})

module.exports = mongoose.model("product",productSchema)