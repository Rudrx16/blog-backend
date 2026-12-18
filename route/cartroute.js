const route = require("express").Router()
const {getCart,postCart,putCart,deleteCart} = require("../controller/cartcontroller")

route.get("/",getCart)

route.post("/",postCart)

route.put("/:id",putCart)

route.delete("/:id",deleteCart)

module.exports = route