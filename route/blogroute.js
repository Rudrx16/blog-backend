const route = require("express").Router()
const {getBlog,postBlog,putBlog,deleteBlog} = require("../controller/blogcontroller")

route.get("/",getBlog)

route.post("/",postBlog)

route.put("/:id",putBlog)

route.delete("/:id",deleteBlog)

module.exports = route