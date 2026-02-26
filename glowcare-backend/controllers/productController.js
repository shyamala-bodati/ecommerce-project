import Product from "../models/Product.js";

export const getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

export const getSingleProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  res.json(product);
};

export const createProduct = async (req, res) => {
  const { name, price, description, image, stock } = req.body;

  const product = await Product.create({
    name,
    price,
    description,
    image,
    stock
  });

  res.status(201).json(product);
};