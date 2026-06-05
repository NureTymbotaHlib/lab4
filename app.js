const express = require('express');
const sequelize = require('./db');

require('./models/Category');
require('./models/User');
require('./models/Product');
require('./models/Order');
require('./models/Review');

const app = express();
app.use(express.json());
app.use(express.static('public'));

app.use('/api/users',      require('./routes/users'));
app.use('/api/categories', require('./routes/categories'));
app.use('/api/products',   require('./routes/products'));
app.use('/api/orders',     require('./routes/orders'));
app.use('/api/reviews',    require('./routes/reviews'));

sequelize.sync({ force: false }).then(() => {
  console.log('Database synced');
  app.listen(3000, () => console.log('Server: http://localhost:3000'));
});