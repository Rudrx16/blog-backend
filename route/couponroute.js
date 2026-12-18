const route = require("express").Router()
const {getCoupon,postCoupon,putCoupon,deleteCoupon} = require("../controller/couponcontroller")

route.get("/",getCoupon)

route.post("/",postCoupon)

route.put("/:id",putCoupon)

route.delete("/:id",deleteCoupon)

module.exports = route