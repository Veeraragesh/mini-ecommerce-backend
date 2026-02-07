const express = require('express');
const app = express();
const dotenv = require('dotenv');
const path = require('path');
const connectDatabase = require('./config/connectDatabase');

// Load environment variables from config.env file
dotenv.config({ path: path.join(__dirname, 'config', 'config.env') });  // here __dirname is current directory


connectDatabase();

const products = require('./routes/products');
const orders = require('./routes/orders');

app.use(express.json());
app.use('/api/v1', products);
app.use('/api/v1', orders);

 
app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
})

