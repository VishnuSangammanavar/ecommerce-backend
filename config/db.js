const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_CONNECT_STRING);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('Database connection failed:', error.message);
    process.exit(1);
  }
  // await mongoose.connect('mongodb://localhost: 27017/shoping')
  //   .then(() => {
  //     console.log("MongoDB cnnected successfully")
  //   })
  //   .catch((error) => {
  //     console.log(error);
  //   });
};

module.exports = connectDB;
