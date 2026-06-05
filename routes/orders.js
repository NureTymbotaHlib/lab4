const router = require('express').Router();
const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');

router.get('/', async (req, res) => {
  res.json(await Order.findAll({ include: [User, Product] }));
});

router.get('/:id', async (req, res) => {
  const order = await Order.findByPk(req.params.id, { include: [User, Product] });
  if (!order) return res.status(404).json({ error: 'Not found' });
  res.json(order);
});

router.post('/', async (req, res) => {
  try {
    const { userId, productIds, total } = req.body;
    const order = await Order.create({ userId, total });
    if (productIds && productIds.length) {
      const products = await Product.findAll({ where: { id: productIds } });
      await order.setProducts(products);
    }
    res.status(201).json(order);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.put('/:id', async (req, res) => {
  const order = await Order.findByPk(req.params.id);
  if (!order) return res.status(404).json({ error: 'Not found' });
  await order.update(req.body);
  res.json(order);
});

router.delete('/:id', async (req, res) => {
  const order = await Order.findByPk(req.params.id);
  if (!order) return res.status(404).json({ error: 'Not found' });
  await order.destroy();
  res.json({ message: 'Deleted' });
});

module.exports = router;
