const route = require("express").Router()
const {getUser,postUser,putUser,deleteUser, login} = require("../controller/usercontroller")
const auth = require("../Middleware/auth")

route.get("/",getUser)

route.post("/",postUser)

route.put("/:id",putUser)

route.delete("/:id",auth,deleteUser)

route.post("/login",login)

module.exports = route 