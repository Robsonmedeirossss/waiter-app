import express from "express";
import mongoose from "mongoose";
import { env } from "./config/env.config.js";
import { router } from "./routes.js";

mongoose.connect(env.DB_URL)
  .then(() => {
    const app = express();

    app.use('/uploads', express.static('uploads'));
    app.use(express.json());
    app.use(router);
    app.listen(env.PORT, () => console.log(`Server running on http://localhost:${env.PORT}`));
    
    console.log('Database connected');
  })
  .catch((error) => console.log('Erro: ', error));

