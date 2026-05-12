import http from 'node:http';
import path from 'node:path';

import express from 'express';

async function main() {
    const PORT = process.env.PORT ?? 8000;

    const app = express();
    const server = http.createServer(app);

    app.use(express.static(path.resolve('./public')));

    app.get('/health', (req, res) =>  res.json({ healthy: true }));

    server.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}

main();
