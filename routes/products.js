const router = require('express').Router();
const Product = require('../models/Product');
const Category = require('../models/Category');

router.get('/', async (req, res) => {
  res.json(await Product.findAll({ include: Category }));
});

router.get('/:id', async (req, res) => {
  const p = await Product.findByPk(req.params.id, { include: Category });
  if (!p) return res.status(404).json({ error: 'Not found' });
  res.json(p);
});

router.post('/', async (req, res) => {
  try {
    res.status(201).json(await Product.create(req.body));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.put('/:id', async (req, res) => {
  const p = await Product.findByPk(req.params.id);
  if (!p) return res.status(404).json({ error: 'Not found' });
  await p.update(req.body);
  res.json(p);
});

router.delete('/:id', async (req, res) => {
  const p = await Product.findByPk(req.params.id);
  if (!p) return res.status(404).json({ error: 'Not found' });
  await p.destroy();
  res.json({ message: 'Deleted' });
});

module.exports = router;
