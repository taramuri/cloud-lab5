const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.all('/', (req, res) => {
    res.set('Access-Control-Allow-Origin', '*');
    res.set('Access-Control-Allow-Headers', 'Content-Type');
    res.set('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
    if (req.method === 'OPTIONS') return res.status(204).send('');
    const name = req.query.name || (req.body && req.body.name) || 'world';
    res.status(200).json({
        hello: name,
        runtime: 'nodejs',
        region: process.env.GOOGLE_CLOUD_REGION || 'unknown'
    });
});

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});