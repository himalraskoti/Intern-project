const dotenv = require('dotenv');
const mongoose = require('mongoose');

const User = require('./src/models/User');
const Product = require('./src/models/Product');
const Order = require('./src/models/Order');
const { products } = require('./src/data/products');

dotenv.config();

async function connect() {
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI missing');
  mongoose.set('strictQuery', true);
  await mongoose.connect(process.env.MONGO_URI);
}

async function importData() {
  await Order.deleteMany();
  await Product.deleteMany();
  await User.deleteMany();

  const admin = await User.create({
    name: 'Admin',
    email: 'admin@shopease.com',
    password: 'Admin123!',
    isAdmin: true,
  });

  await Product.insertMany(products);

  console.log('Seed data imported');
  console.log('Admin login:', 'admin@shopease.com', 'Admin123!');
}

async function destroyData() {
  await Order.deleteMany();
  await Product.deleteMany();
  await User.deleteMany();
  console.log('Seed data destroyed');
}

async function run() {
  try {
    await connect();
    if (process.argv[2] === '-d') {
      await destroyData();
    } else {
      await importData();
    }
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
}

run();

