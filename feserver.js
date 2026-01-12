import express from 'express';
import path from 'path';
import cors from 'cors';
import timeout from 'connect-timeout';
import { createProxyMiddleware } from 'http-proxy-middleware';
import dotenv from 'dotenv';
dotenv.config();
const app = express();
const port = process.env.PORT || 3001;
const BE_HOST = process.env.BACKEND_HOST || 'localhost';
const BE_PORT = process.env.BACKEND_PORT || 3000;
// app.use(cors({ origin: 'http://127.0.0.1:5500' }));

import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use('/api', createProxyMiddleware({
//     target: `http://${BE_HOST}:${BE_PORT}`, // community-backend:3000, localhost:3000
//     changeOrigin: true,
//     pathRewrite: { '^/api': '' }, 
// }));
app.use('/api', createProxyMiddleware({
    target: `http://${BE_HOST}:${BE_PORT}`, // localhost:3000
    changeOrigin: true,
    pathRewrite: { '^/api': '' }, // /api/users -> /users 로 변경해서 백엔드 전달
    onProxyReq: (proxyReq, req, res) => {
        console.log(`[Proxy] ${req.method} ${req.url} -> http://${BE_HOST}:${BE_PORT}${proxyReq.path}`);
    }
}));
app.use(express.static(path.join(__dirname)));
app.use(express.static(path.join(__dirname, 'CSS')));
app.use(express.static(path.join(__dirname, 'JS')));
app.use(timeout('5s'));
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '/HTML', 'loginpage.html'));
});
app.get('/sinup', (req, res) => {
    res.sendFile(path.join(__dirname, './HTML', 'sinup.html'));
});
app.get('/dialog', (req, res) => {
    res.sendFile(path.join(__dirname, './HTML', 'dialog.html'));
});
app.get('/adddialog', (req, res) => {
    res.sendFile(path.join(__dirname, './HTML', 'adddialog.html'));
});
app.get('/infochange', (req, res) => {
    res.sendFile(path.join(__dirname, './HTML', 'infochange.html'));
});
app.get('/writingpage', (req, res) => {
    res.sendFile(path.join(__dirname, './HTML', 'writingpage.html'));
});
app.get('/writingchange', (req, res) => {
    res.sendFile(path.join(__dirname, './HTML', 'writingchange.html'));
});
app.get('/passwordcange', (req, res) => {
    res.sendFile(path.join(__dirname, './HTML', 'passwordcange.html'));
});

app.listen(port, () => {
    console.log(`server start!! port ${port}`);
});
