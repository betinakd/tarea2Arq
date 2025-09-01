import express from 'express';
import dotenv from 'dotenv';
import { errorConverter, errorHandler } from './middelwares/error';
import playerRoutes from './routes/playerRoutes';
import resourceRoutes from './routes/resourceRoutes';
import craftRoutes from './routes/craftRoutes';

dotenv.config();
const PORT = process.env.PORT || 3000;

const app = express();
app.use(express.json());

app.use(playerRoutes);
app.use(resourceRoutes);
app.use(craftRoutes);

app.use(errorConverter);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running in port ${PORT}`);
});
