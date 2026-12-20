const { Router } = require("express")
const { get_all_products, add_product, get_one_product, update_product, delete_product, } = require("../controller/products.controller")
const { authorazition, checkAdmin } = require("../middleware/authorazition")

const productRouter = Router()

productRouter.get("/get_all_products", get_all_products)
productRouter.get("/get_one_product/:id", get_one_product)
productRouter.post("/add_product", add_product)
productRouter.post("/update_product/:id", update_product)
productRouter.post("/delete_product/:id", delete_product)

module.exports = productRouter