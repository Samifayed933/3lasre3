import http from 'http';
import { app } from './app';
import { initSocket } from './services/socket';
import dotenv from 'dotenv';
dotenv.config();

const PORT = process.env.PORT || 4000;
const server = http.createServer(app);

initSocket(server);

server.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
