const express = require('express')
const app = express()
const port = 3000
require('dotenv').config();
require('./config/db')();

const cors = require('cors');
app.use(cors());

app.use(express.json())


app.use('/api/product', require('./routes/product.routes'));
app.use('/api/payment', require('./routes/payment.routes'));
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
