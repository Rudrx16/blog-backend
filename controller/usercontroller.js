const User = require("../model/user")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

exports.getUser = async (req,res) => {
    try {
       const data = await User.find()
       res.json({error:false,data:data})
    } catch (error) {
        res.status(500).json({errors:true,message:error.message})
    }
}

exports.postUser = async (req,res) => {
    try {
        const userExist = await User.findOne({email:req.body.email})
        if(userExist) return res.status(500).json({errors:true,message:"user already exists"})

            req.body.password = await bcrypt.hash(req.body.password,10)

       const data = await User.create(req.body) 
       res.json({error:false,data:data})
    } catch (error) {
        res.status(500).json({errors:true,message:error.message})
    }
}

exports.login = async (req,res) => {
    try {
      const userExist = await User.findOne({email:req.body.email})
      if(!userExist) return res.status(500).json({errors:true,message:"email or password is invalid"})  

        const conformPassword = await bcrypt.compare(req.body.password,userExist.password)
        if(!conformPassword) return res.status(500).json({errors:true,message:"email or password is invalid"})


            const token = await jwt.sign({_id:userExist._id},process.env.SEC)

            res.json({errors:false,data:{token:token,user:userExist}})


    } catch (error) {
        res.status(500).json({})
    }
}

exports.putUser = async (req,res) => {
    try {
       const data = await User.findByIdAndUpdate(req.params.id,req.body,{new:true}) 
       res.json({error:false,data:data})
    } catch (error) {
        res.status(500).json({errors:true,message:error.message})
    }
}

exports.deleteUser = async (req,res) => {
    try {
       const data = await User.findByIdAndDelete(req.params.id)
       res.json({error:false,data:data})
    } catch (error) {
        res.status(500).json({errors:true,message:error.message})
    }
}