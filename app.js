const categoryRoute = require("./route/categoryroute")
const productRoute = require("./route/productroute")
const userRoute = require("./route/userroute")
const couponRoute = require("./route/couponroute")
const cartRoute = require("./route/cartroute")
const blogRoute = require("./route/blogroute")
const cors = require("cors")
const express = require("express")
const { default: mongoose } = require("mongoose")
require("dotenv/config")

const app = express()

app.use(cors())
app.use(express.json())


app.get("/",(req,res)=>{
    res.send("home")
})

app.use("/api/category",categoryRoute)
app.use("/api/product",productRoute)
app.use("/api/user",userRoute)
app.use("/api/coupon",couponRoute)
app.use("/api/cart",cartRoute)
app.use("/api/blog",blogRoute)


app.listen(process.env.PORT)

async function dbConnection() {
    try {
       await mongoose.connect(process.env.DB)
       console.log("DB is Connected");
    } catch (error) {
        console.log(error.message);
    }
}

dbConnection()