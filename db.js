const mongoose = require('mongoose');

// Best Practice: Use 127.0.0.1 instead of 'localhost' to avoid IPv6 resolution lags
const mongoURL = 'mongodb://127.0.0.1:27017/hotels';


// 1. Handle Initial Connection
// Mongoose 6+ and later do not require useNewUrlParser or useUnifiedTopology
mongoose.connect(mongoURL)
  .then(() => console.log("Initial MongoDB connection successful"))
  .catch(err => {
    console.error('Initial MongoDB connection error:', err);
    process.exit(1); // Optional: Stop app if it can't connect at start
  });

const db = mongoose.connection; 

// 2. Handle Runtime Events (Errors after established connection)
db.on('connected', () => {
    console.log('Mongoose connected to db');
});

db.on('error', (err) => {
    console.error('Mongoose runtime connection error:', err);
});

db.on('disconnected', () => {
    console.log('Mongoose disconnected');
});

// 3. Graceful Shutdown (Best Practice for 2025)
// process.on('SIGINT', async () => {
//     await db.close();
//     console.log('Mongoose connection closed through app termination');
//     process.exit(0);
// });

module.exports = db;
