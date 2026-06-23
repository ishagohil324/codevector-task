require('dotenv').config();
const express = require('express');

const cors = require('cors');
const productsRouter = require('./routes/products');


const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.static('public'));
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'CodeVector API running' });
});

app.use('/products', productsRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});