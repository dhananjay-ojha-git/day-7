require('dotenv').config(); //ye line .env file me likhe gaye variables ko access karne ke liye use hoti hai.
const app = require('./src/app');
const connectDb = require('./src/config/database');
const mongoose = require('mongoose');


connectDb();

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});