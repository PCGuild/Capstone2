import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import errorHandler from './middleware/error.middleware.js';
import userRoutes from './routes/user.routes.js';
import sellerManagementRoutes from './routes/sellerManagement.routes.js';

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

app.use('/api/users', userRoutes);
app.use('/api/admin', sellerManagementRoutes);
app.use(errorHandler);

export default app;
