import express from 'express';

const app = express();

const ip: string = '127.0.0.1';
const port = 8000;

app.listen(port, ip, () => {
    console.log(`URI: http://${ip}:${port}`);
});
