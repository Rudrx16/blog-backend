const mongoose = require("mongoose")
const blogSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    content:{
        type:String,
        required:true
    },
    slug:{
        type:String
    },
    user:{
        type:mongoose.SchemaTypes.ObjectId,
        ref:"user"
    }
},{
    timestamps:true
})

module.exports = mongoose.model("blog",blogSchema)