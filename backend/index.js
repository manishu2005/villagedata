import dotenv from 'dotenv'
dotenv.config();
import express from 'express'
import cors from 'cors'
import {Server} from 'socket.io'
import http from 'http'
import router from './src/routes/routes.js'
import helmet from 'helmet'
import compression from 'compression';
import docsRoutes from './src/routes/docsRoutes.js'
import authRoutes from './src/routes/authRoutes.js'
import { securityHeaders } from './src/middleware/securityHeaders.js';
import adminRoutes from './src/routes/adminRoutes.js'
const app = express();
const server = http.createServer(app);
app.use(helmet({
  contentSecurityPolicy: false, // Handled by our custom middleware for better control
}));
app.use(securityHeaders);
app.use(compression());

app.use(cors());
app.use(express.json());
app.use("/api/v1",router)
app.use("/api",docsRoutes)

app.use("/api/v1/auth",authRoutes );
app.use("/api/v1/admin", adminRoutes);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // Your Vite dev server URL
    methods: ["GET", "POST"]
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");

});