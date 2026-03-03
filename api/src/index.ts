import http from "node:http";
import express from "express";
import { Server } from "socket.io";
import mongoose from "mongoose";
import { env } from "./config/env.config.js";
import { router } from "./routes.js";
import { cors } from "./middleware/cors.js";

const app = express();
const server = http.createServer(app);
export const io = new Server(server);


mongoose.connect(env.DB_URL)
  .then(() => {

    app.use('/uploads', express.static('uploads'));
    app.use(express.json());
    app.use(cors);
    app.use(router);
    server.listen(env.PORT, () => console.log(`Server running on http://localhost:${env.PORT}`));
    
    console.log('Database connected');
  })
  .catch((error) => console.log('Erro: ', error));

