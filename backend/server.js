import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import loginRouter from './routes/login.js';

import publicacionesRoutes from './routes/publicacionesController.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());


app.use('/api/publicaciones', publicacionesRoutes);
app.use('/api/login', loginRouter);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});
