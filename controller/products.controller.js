const uuid = require("uuid")
const { read_file, write_file } = require("../utils/fileSystem")

const get_all_products = async (req, res) => {
  const products = read_file("products.json")
  res.render("index", { products })
}

const add_product = async (req, res) => {
  const { title, price, inStock } = req.body
  const products = read_file("products.json")
  products.push({
    id: uuid.v4(),
    title,
    price,
    inStock
  })

  write_file("products.json", products)
  res.status(302).redirect("http://localhost:4001/get_all_products")
}

const get_one_product = async (req, res) => {
  const { id } = req.params
  const products = read_file("products.json")
  const founProduct = products.find((item) => item.id === id)

  if (!founProduct) {
    return res.status(404).json({ message: "Mahsulot topilmadi" })
  }

  res.render("details", { founProduct })
}

const update_product = async (req, res) => {
  const { title, price, inStock } = req.body
  const { id } = req.params
  const products = read_file("products.json")
  const founProduct = products.find((item) => item.id === id)

  if (!founProduct) {
    return res.status(404).json({ message: "Mahsulot topilmadi" })
  }

  products.forEach((item) => {
    if (item.id === id) {
      item.title = title ? title : item.title
      item.price = price ? price : item.price
      item.inStock = inStock ? inStock : item.inStock
    }
  })

  write_file("products.json", products)
  res.status(302).redirect("http://localhost:4001/get_one_product/" + id)
}

const delete_product = async (req, res) => {
  const { id } = req.params
  const products = read_file("products.json")
  const founProduct = products.find((item) => item.id === id)

  if (!founProduct) {
    return res.status(404).json({ message: "Mahsulot topilmadi" })
  }

  products.forEach((item, ind) => {
    if (item.id === id) {
      products.splice(ind, 1)
    }
  })

  write_file("products.json", products)
  res.status(302).redirect("http://localhost:4001/get_all_products")
}

module.exports = {
  get_all_products,
  add_product,
  get_one_product,
  update_product,
  delete_product
}