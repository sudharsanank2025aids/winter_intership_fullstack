import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config();

const app = express();

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("connected to db"))
  .catch((err) => console.log(err));

app.get('/api', (req, res) => {
  res.send("Get api working");
});

app.listen(3000, () => {
  console.log('server running on 3000');
});