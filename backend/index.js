import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import foodRouter from './routes/foodRoute.js';
import userRouter from './routes/userRoute.js';
import 'dotenv/config';
import cartRouter from './routes/cartRoute.js';
import orderRouter from './routes/orderRoute.js';


// import dotenv from 'dotenv';
// dotenv.config();


// app config
const app = express();
const port = 4000;

// middlewares
app.use(express.json());
app.use(cors());

// db config
connectDB();

// api endpoints
app.use('/api/food', foodRouter);
app.use('/images', express.static('uploads'));
app.use('/api/user', userRouter);
app.use('/api/cart', cartRouter);
app.use('/api/order', orderRouter)

// api endpoints
app.get('/', (req, res) => {
    res.send('Hello from the backend!');
});

// listener
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

// tm1S5hq6GlnQT3t0;
// db_user;

// mongodb+srv://db_user:tm1S5hq6GlnQT3t0@cluster0.6lwnzhh.mongodb.net/?