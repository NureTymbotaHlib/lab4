const sequelize = require('./db');

require('./models/Category');
require('./models/User');
require('./models/Product');
require('./models/Order');
require('./models/Review');

const Category = require('./models/Category');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');
const Review = require('./models/Review');

async function seed() {
  await sequelize.sync({ force: true });
  console.log('Database cleared and recreated');

  const categories = await Category.bulkCreate([
    { name: 'Електроніка' },
    { name: 'Одяг' },
    { name: 'Книги' },
    { name: 'Спорт' },
    { name: 'Побутова техніка' }
  ]);

  const users = await User.bulkCreate([
    { name: 'Іван Петренко',   email: 'ivan@mail.com',    password: 'hash1' },
    { name: 'Олена Коваль',    email: 'olena@mail.com',   password: 'hash2' },
    { name: 'Микола Бондар',   email: 'mykola@mail.com',  password: 'hash3' },
    { name: 'Тетяна Шевченко', email: 'tetyana@mail.com', password: 'hash4' }
  ]);

  const products = await Product.bulkCreate([
    { name: 'Ноутбук Lenovo',        price: 28000, stock: 5,  categoryId: 1 },
    { name: 'Смартфон Samsung',      price: 15000, stock: 12, categoryId: 1 },
    { name: 'Навушники Sony',        price: 3500,  stock: 20, categoryId: 1 },
    { name: 'Куртка зимова',         price: 2800,  stock: 8,  categoryId: 2 },
    { name: 'Кросівки Nike',         price: 4200,  stock: 15, categoryId: 2 },
    { name: 'JavaScript: Good Parts',price: 450,   stock: 30, categoryId: 3 },
    { name: 'Clean Code',            price: 520,   stock: 25, categoryId: 3 },
    { name: 'Гантелі 10 кг',         price: 1200,  stock: 10, categoryId: 4 },
    { name: 'Пилосос Philips',       price: 6500,  stock: 7,  categoryId: 5 },
    { name: 'Мікрохвильовка LG',     price: 4800,  stock: 4,  categoryId: 5 }
  ]);

  const order1 = await Order.create({ userId: 1, total: 31500, status: 'completed' });
  await order1.setProducts([products[0], products[2]]);

  const order2 = await Order.create({ userId: 2, total: 15000, status: 'pending' });
  await order2.setProducts([products[1]]);

  const order3 = await Order.create({ userId: 3, total: 7000, status: 'completed' });
  await order3.setProducts([products[5], products[6], products[7]]);

  const order4 = await Order.create({ userId: 1, total: 4200, status: 'shipped' });
  await order4.setProducts([products[4]]);

  const order5 = await Order.create({ userId: 4, total: 11300, status: 'pending' });
  await order5.setProducts([products[8], products[2]]);

  await Review.bulkCreate([
    { userId: 1, productId: 1, rating: 5, comment: 'Чудовий ноутбук, рекомендую!' },
    { userId: 1, productId: 3, rating: 4, comment: 'Гарний звук, але трохи тисне' },
    { userId: 2, productId: 2, rating: 5, comment: 'Швидкий та надійний смартфон' },
    { userId: 3, productId: 6, rating: 5, comment: 'Найкраща книга з JS' },
    { userId: 3, productId: 7, rating: 5, comment: 'Обовʼязково до прочитання' },
    { userId: 4, productId: 9, rating: 3, comment: 'Непогано, але шумнуватий' },
    { userId: 2, productId: 5, rating: 4, comment: 'Зручні та легкі' }
  ]);

  console.log('Seed completed: 5 categories, 4 users, 10 products, 5 orders, 7 reviews');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });