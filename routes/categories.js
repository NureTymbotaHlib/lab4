const router = require('express').Router();
const Category = require('../models/Category');

router.get('/', async (req, res) => {
  res.json(await Category.findAll());
});

router.post('/', async (req, res) => {
  try {
    res.status(201).json(await Category.create(req.body));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.put('/:id', async (req, res) => {
  const cat = await Category.findByPk(req.params.id);
  if (!cat) return res.status(404).json({ error: 'Not found' });
  await cat.update(req.body);
  res.json(cat);
});

router.delete('/:id', async (req, res) => {
  const cat = await Category.findByPk(req.params.id);
  if (!cat) return res.status(404).json({ error: 'Not found' });
  await cat.destroy();
  res.json({ message: 'Deleted' });
});

module.exports = router;
