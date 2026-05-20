const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');
const { assertNonEmpty, assertPositiveNumber } = require('../utils/validate');

function parseProductBody(body, isUpdate = false) {
  const data = {};

  if (!isUpdate || body.name !== undefined) {
    data.name = assertNonEmpty(body.name, 'Product name');
  }
  if (!isUpdate || body.description !== undefined) {
    data.description = assertNonEmpty(body.description, 'Description');
  }
  if (!isUpdate || body.category !== undefined) {
    data.category = assertNonEmpty(body.category, 'Category');
  }
  if (body.brand !== undefined) data.brand = String(body.brand || '').trim();
  if (body.image !== undefined) data.image = String(body.image || '').trim();
  if (!isUpdate || body.price !== undefined) {
    data.price = assertPositiveNumber(body.price, 'Price');
  }
  if (!isUpdate || body.countInStock !== undefined) {
    data.countInStock = Math.floor(assertPositiveNumber(body.countInStock, 'Stock'));
  }

  return data;
}

// @desc   Get products (search, category, pagination)
// @route  GET /api/products?keyword=&category=&page=1&limit=8
// @access Public
const getProducts = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 8));
  const keyword = (req.query.keyword || '').trim();
  const category = (req.query.category || '').trim();

  const filter = {};
  if (keyword) filter.name = { $regex: keyword, $options: 'i' };
  if (category) filter.category = category;

  const count = await Product.countDocuments(filter);
  const products = await Product.find(filter)
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  res.json({
    products,
    page,
    pages: Math.max(1, Math.ceil(count / limit)),
    total: count,
  });
});

// @desc   Get single product
// @route  GET /api/products/:id
// @access Public
const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  res.json(product);
});

// @desc   Admin create product
// @route  POST /api/products
// @access Private/Admin
const createProduct = asyncHandler(async (req, res) => {
  const data = parseProductBody(req.body, false);
  const product = await Product.create(data);
  res.status(201).json(product);
});

// @desc   Admin update product
// @route  PUT /api/products/:id
// @access Private/Admin
const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const data = parseProductBody(req.body, true);
  Object.assign(product, data);

  const updated = await product.save();
  res.json(updated);
});

// @desc   Admin delete product
// @route  DELETE /api/products/:id
// @access Private/Admin
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  await product.deleteOne();
  res.json({ message: 'Product removed' });
});

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
