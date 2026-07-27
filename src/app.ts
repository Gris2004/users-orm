import express from 'express';
import { pool, connectDatabase } from '../config/database.js'

const app = express();

const ip: string = '127.0.0.1';
const port = 8000;

connectDatabase();

app.listen(port, ip, () => {
    console.log(`URI: http://${ip}:${port}`);
});
