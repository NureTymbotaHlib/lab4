const router = require('express').Router();
const Review = require('../models/Review');
const User = require('../models/User');
const Product = require('../models/Product');

router.get('/', async (req, res) => {
  res.json(await Review.findAll({ include: [User, Product] }));
});

router.post('/', async (req, res) => {
  try {
    res.status(201).json(await Review.create(req.body));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.put('/:id', async (req, res) => {
  const r = await Review.findByPk(req.params.id);
  if (!r) return res.status(404).json({ error: 'Not found' });
  await r.update(req.body);
  res.json(r);
});

router.delete('/:id', async (req, res) => {
  const r = await Review.findByPk(req.params.id);
  if (!r) return res.status(404).json({ error: 'Not found' });
  await r.destroy();
  res.json({ message: 'Deleted' });
});

module.exports = router;
